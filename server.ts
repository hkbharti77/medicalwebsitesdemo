import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Configure a valid API key in Settings > Secrets to use live Gemini AI features.',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(raw)) {
    return {
      status: 403,
      message:
        'This Gemini request requires a valid or billing-enabled API key in Settings > Secrets.',
    };
  }
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(raw)) {
    return {
      status: 429,
      message:
        'API quota reached or paid-tier key required for this model. Check Settings > Secrets.',
    };
  }
  if (/not configured/i.test(raw)) {
    return { status: 503, message: raw };
  }
  return { status: 500, message: raw || 'Unable to complete Gemini request.' };
}

const VALID_ASPECT_RATIOS = new Set([
  '1:1',
  '2:3',
  '3:2',
  '3:4',
  '4:3',
  '9:16',
  '16:9',
  '21:9',
]);
const VALID_IMAGE_SIZES = new Set(['1K', '2K', '4K']);
const VALID_VIDEO_RATIOS = new Set(['16:9', '9:16']);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'aarogya-pharmacy-demo' });
  });

  // 1. Google Search Grounding (gemini-4-hydrogen + googleSearch)
  app.post('/api/gemini/search', async (req, res) => {
    try {
      const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
      const scope = typeof req.body?.scope === 'string' ? req.body.scope : 'regulatory';
      if (!query || query.length > 400) {
        res.status(400).json({ error: 'Please enter a concise search query (1-400 characters).' });
        return;
      }

      const ai = getGeminiClient();
      const systemInstruction =
        scope === 'regulatory'
          ? 'You are a public pharmacy regulatory information assistant for Uttar Pradesh, India. Answer concisely in clear bullet points citing official Uttar Pradesh FSDA or CDSCO public rules. Never invent government order numbers or give medical treatment advice. Remind readers to confirm official directives with the licensing authority.'
          : 'You are a pharmacy catalogue information assistant. Provide factual public pharmaceutical reference context (generic composition, therapeutic class, storage guidance) based on grounded search results. Never provide personal medical diagnosis, treatment recommendations, or dosage prescriptions.';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: query,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources: Array<{ title: string; uri: string }> = [];
      const seen = new Set<string>();
      for (const chunk of chunks) {
        const web = chunk?.web;
        if (web?.uri && !seen.has(web.uri)) {
          seen.add(web.uri);
          sources.push({
            title: web.title || web.uri,
            uri: web.uri,
          });
        }
      }

      res.json({
        text: response.text ?? 'No grounded information returned.',
        sources,
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. Gemini Intelligence Assistant (supports fast / general / complex / deep modes)
  app.post('/api/gemini/assist', async (req, res) => {
    try {
      const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      const mode = typeof req.body?.mode === 'string' ? req.body.mode : 'general';
      if (!prompt || prompt.length > 1000) {
        res.status(400).json({ error: 'Please provide a question between 1 and 1000 characters.' });
        return;
      }

      const modelMap: Record<string, string> = {
        fast: 'gemini-3.5-flash-lite',
        general: 'gemini-4-hydrogen',
        complex: 'gemini-4-neon',
        deep: 'gemini-4-carbon',
      };
      const selectedModel = modelMap[mode] || 'gemini-4-hydrogen';

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: selectedModel,
        contents: prompt,
        config: {
          systemInstruction:
            'You are an informational pharmacy assistant for Aarogya Medical & Pharmacy (a demonstration website developed by GyanVaniAI Technologies for medical stores in Uttar Pradesh). Help visitors understand generic vs brand terminology, pharmacy transparency disclosures, storage care, or how to frame an availability enquiry. Strictly refuse to provide treatment recommendations, medical diagnosis, or personal dosage instructions; direct medical questions to a qualified physician or registered pharmacist. Keep answers structured and under 180 words.',
        },
      });

      res.json({
        text: response.text ?? '',
        model: selectedModel,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. High-Quality Image Generation (gemini-nano-banana-3 with aspectRatio & 1K/2K/4K size)
  app.post('/api/gemini/image', async (req, res) => {
    try {
      const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      const aspectRatio =
        typeof req.body?.aspectRatio === 'string' &&
        VALID_ASPECT_RATIOS.has(req.body.aspectRatio)
          ? req.body.aspectRatio
          : '16:9';
      const imageSize =
        typeof req.body?.imageSize === 'string' &&
        VALID_IMAGE_SIZES.has(req.body.imageSize)
          ? req.body.imageSize
          : '1K';

      if (!prompt || prompt.length > 600) {
        res.status(400).json({ error: 'Please provide an image prompt (1-600 characters).' });
        return;
      }

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-nano-banana-3',
        contents: {
          parts: [
            {
              text: `${prompt}. Clean, trustworthy modern healthcare and Indian retail pharmacy aesthetic, high editorial fidelity, no forged official government seals.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio,
            imageSize,
          },
        },
      });

      let imageUrl: string | null = null;
      let caption = '';
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if ((part as { thought?: boolean }).thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          caption += part.text;
        }
      }

      if (!imageUrl) {
        res.status(502).json({ error: 'No image was returned by gemini-nano-banana-3.' });
        return;
      }

      res.json({
        imageUrl,
        caption: caption.trim(),
        aspectRatio,
        imageSize,
        model: 'gemini-nano-banana-3',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 4. Image-to-Video Animation (gemini-omni-1.2-flash via Interactions API)
  app.post('/api/gemini/video', async (req, res) => {
    try {
      const imageBase64 =
        typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
      const mimeType =
        typeof req.body?.mimeType === 'string' ? req.body.mimeType.trim() : 'image/png';
      const prompt =
        typeof req.body?.prompt === 'string' && req.body.prompt.trim()
          ? req.body.prompt.trim()
          : 'Subtle cinematic camera glide across the modern pharmacy interior with soft sunlit glass reflections.';
      const aspectRatio =
        typeof req.body?.aspectRatio === 'string' &&
        VALID_VIDEO_RATIOS.has(req.body.aspectRatio)
          ? (req.body.aspectRatio as '16:9' | '9:16')
          : '16:9';

      if (!imageBase64) {
        res.status(400).json({ error: 'Please upload a photo before animating it into a video.' });
        return;
      }

      const ai = getGeminiClient();
      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: [
            {
              type: 'image',
              mime_type: mimeType,
              data: imageBase64,
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: aspectRatio,
          },
        },
        { timeout: 300000 },
      );

      const videoPart = interaction.output_video;
      if (!videoPart?.data && !videoPart?.uri) {
        res.status(502).json({ error: 'No video output was returned by gemini-omni-1.2-flash.' });
        return;
      }

      const videoMime = videoPart.mime_type || 'video/mp4';
      const videoUrl = videoPart.data
        ? `data:${videoMime};base64,${videoPart.data}`
        : videoPart.uri;

      res.json({
        videoUrl,
        aspectRatio,
        model: 'gemini-omni-1.2-flash',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aarogya Medical & Pharmacy server listening on http://localhost:${PORT}`);
  });
}

startServer();
