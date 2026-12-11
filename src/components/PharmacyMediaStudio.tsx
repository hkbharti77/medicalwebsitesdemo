import { useState } from 'react';
import { Film, Image as ImageIcon, Loader2, MessageSquareText, Upload } from 'lucide-react';

type StudioTab = 'image' | 'video' | 'assist';

const ASPECT_RATIOS = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'] as const;
const IMAGE_SIZES = ['1K', '2K', '4K'] as const;
const VIDEO_RATIOS = ['16:9', '9:16'] as const;

export default function PharmacyMediaStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>('image');

  // Image generator state (gemini-nano-banana-3)
  const [imgPrompt, setImgPrompt] = useState(
    'Modern Indian pharmacy counter banner with frosted glass shelves, clean emerald accents, and QR information standee',
  );
  const [aspectRatio, setAspectRatio] = useState<(typeof ASPECT_RATIOS)[number]>('16:9');
  const [imageSize, setImageSize] = useState<(typeof IMAGE_SIZES)[number]>('1K');
  const [imgLoading, setImgLoading] = useState(false);
  const [imgError, setImgError] = useState<string | null>(null);
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);

  // Video animator state (gemini-omni-1.2-flash)
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedBase64, setUploadedBase64] = useState<string>('');
  const [uploadedMime, setUploadedMime] = useState<string>('image/png');
  const [videoPrompt, setVideoPrompt] = useState(
    'Smooth slow cinematic camera glide across the sunlit pharmacy showcase with subtle glass reflections.',
  );
  const [videoRatio, setVideoRatio] = useState<(typeof VIDEO_RATIOS)[number]>('16:9');
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);

  // Gemini Intelligence state
  const [assistPrompt, setAssistPrompt] = useState(
    'Draft a clear counter notice explaining how customers can verify medicine generic names and storage temperatures.',
  );
  const [assistMode, setAssistMode] = useState<'fast' | 'general' | 'complex' | 'deep'>('general');
  const [assistLoading, setAssistLoading] = useState(false);
  const [assistError, setAssistError] = useState<string | null>(null);
  const [assistOutput, setAssistOutput] = useState<string | null>(null);

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgPrompt.trim()) return;
    setImgLoading(true);
    setImgError(null);
    try {
      const res = await fetch('/api/gemini/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: imgPrompt, aspectRatio, imageSize }),
      });
      const data = await res.json();
      if (!res.ok) {
        setImgError(data.error || 'Image generation failed.');
      } else {
        setGeneratedImg(data.imageUrl);
      }
    } catch {
      setImgError('Network error while generating image.');
    } finally {
      setImgLoading(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setUploadedPreview(dataUrl);
      const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        setUploadedMime(match[1]);
        setUploadedBase64(match[2]);
      }
      setVideoError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnimateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedBase64) {
      setVideoError('Please upload a pharmacy or storefront photo first.');
      return;
    }
    setVideoLoading(true);
    setVideoError(null);
    try {
      const res = await fetch('/api/gemini/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: uploadedBase64,
          mimeType: uploadedMime,
          prompt: videoPrompt,
          aspectRatio: videoRatio,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setVideoError(data.error || 'Video animation failed.');
      } else {
        setGeneratedVideo(data.videoUrl);
      }
    } catch {
      setVideoError('Network error while animating image into video.');
    } finally {
      setVideoLoading(false);
    }
  };

  const handleAssist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistPrompt.trim()) return;
    setAssistLoading(true);
    setAssistError(null);
    try {
      const res = await fetch('/api/gemini/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: assistPrompt, mode: assistMode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAssistError(data.error || 'Assistant request failed.');
      } else {
        setAssistOutput(data.text);
      }
    } catch {
      setAssistError('Network error while contacting Gemini assistant.');
    } finally {
      setAssistLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-indigo-200/80 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-indigo-700">
            Interactive Pharmacy Media &amp; Content Studio
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Create Storefront Visuals, Animated Tours &amp; Patient Notices
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Optional demonstration tools for pharmacy owners to create custom
            promotional banners in 1K–4K resolutions, animate real store photos
            into short video reels, or draft clear non-clinical store notices.
          </p>
        </div>

        {/* Segmented Control Tabs */}
        <div
          role="tablist"
          aria-label="Pharmacy Media Studio tools"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'image'}
            onClick={() => setActiveTab('image')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'image'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Visual Generator
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'video'}
            onClick={() => setActiveTab('video')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'video'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Animate Photo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'assist'}
            onClick={() => setActiveTab('assist')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition whitespace-nowrap ${
              activeTab === 'assist'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            Smart Copy Assist
          </button>
        </div>
      </div>

      {/* Tab 1: High-Quality Image Generation (Aspect Ratio + 1K/2K/4K) */}
      {activeTab === 'image' && (
        <form onSubmit={handleGenerateImage} className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="studio-image-prompt"
                className="block text-sm font-medium text-slate-800"
              >
                Visual Description
              </label>
              <textarea
                id="studio-image-prompt"
                rows={3}
                value={imgPrompt}
                onChange={(e) => setImgPrompt(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800">
                Aspect Ratio
              </span>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
                    aria-pressed={aspectRatio === ratio}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold tabular-nums transition ${
                      aspectRatio === ratio
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800">
                Output Resolution
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {IMAGE_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setImageSize(sz)}
                    aria-pressed={imageSize === sz}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold transition ${
                      imageSize === sz
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sz} High-Res
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={imgLoading}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {imgLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Generating {imageSize} ({aspectRatio})...
                </>
              ) : (
                `Generate Visual (${aspectRatio} · ${imageSize})`
              )}
            </button>

            {imgError && (
              <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {imgError}
              </p>
            )}
          </div>

          <div className="lg:col-span-6 flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 min-h-[260px]">
            {generatedImg ? (
              <img
                src={generatedImg}
                alt="Generated pharmacy visual"
                className="max-h-[340px] w-auto rounded-xl object-contain shadow-sm"
              />
            ) : (
              <div className="text-center text-sm text-slate-500 max-w-xs">
                <ImageIcon className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-medium text-slate-700">
                  Preview Canvas ({aspectRatio} · {imageSize})
                </p>
                <p className="mt-1 text-xs">
                  Choose any aspect ratio and 1K, 2K, or 4K size, then generate
                  a custom storefront banner.
                </p>
              </div>
            )}
          </div>
        </form>
      )}

      {/* Tab 2: Photo-to-Video Animation (16:9 or 9:16) */}
      {activeTab === 'video' && (
        <form onSubmit={handleAnimateVideo} className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="studio-photo-upload"
                className="block text-sm font-medium text-slate-800"
              >
                Upload Storefront or Interior Photo
              </label>
              <label
                htmlFor="studio-photo-upload"
                className="mt-1.5 flex min-h-[96px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center transition hover:border-indigo-400 hover:bg-indigo-50/40"
              >
                <Upload className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <span className="mt-1.5 text-xs font-medium text-slate-700">
                  {uploadedPreview ? 'Change uploaded photo' : 'Click to upload PNG or JPG photo'}
                </span>
                <input
                  id="studio-photo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="studio-video-prompt"
                className="block text-sm font-medium text-slate-800"
              >
                Camera &amp; Motion Direction
              </label>
              <textarea
                id="studio-video-prompt"
                rows={2}
                value={videoPrompt}
                onChange={(e) => setVideoPrompt(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800">
                Video Orientation
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {VIDEO_RATIOS.map((vr) => (
                  <button
                    key={vr}
                    type="button"
                    onClick={() => setVideoRatio(vr)}
                    aria-pressed={videoRatio === vr}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold transition ${
                      videoRatio === vr
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {vr === '16:9' ? '16:9 Landscape' : '9:16 Portrait'}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={videoLoading}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {videoLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Animating Photo into Video...
                </>
              ) : (
                `Animate Photo (${videoRatio})`
              )}
            </button>

            {videoError && (
              <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {videoError}
              </p>
            )}
          </div>

          <div className="lg:col-span-6 flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 min-h-[260px]">
            {generatedVideo ? (
              <video
                src={generatedVideo}
                controls
                playsInline
                className="max-h-[340px] w-full rounded-xl bg-slate-950"
              />
            ) : uploadedPreview ? (
              <div className="space-y-2 text-center">
                <img
                  src={uploadedPreview}
                  alt="Uploaded starting frame"
                  className="mx-auto max-h-[240px] rounded-xl object-contain shadow-sm"
                />
                <p className="text-xs text-slate-500">
                  Starting frame ready for {videoRatio} video generation.
                </p>
              </div>
            ) : (
              <div className="text-center text-sm text-slate-500 max-w-xs">
                <Film className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-medium text-slate-700">Video Preview Stage</p>
                <p className="mt-1 text-xs">
                  Upload a store interior or product photo and animate it in 16:9
                  or 9:16 format.
                </p>
              </div>
            )}
          </div>
        </form>
      )}

      {/* Tab 3: Smart Copy & Information Intelligence */}
      {activeTab === 'assist' && (
        <form onSubmit={handleAssist} className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="studio-assist-prompt"
                className="block text-sm font-medium text-slate-800"
              >
                Information or Store Communication Request
              </label>
              <textarea
                id="studio-assist-prompt"
                rows={3}
                value={assistPrompt}
                onChange={(e) => setAssistPrompt(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-800">
                Reasoning Profile
              </span>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    ['fast', 'Fast'],
                    ['general', 'General'],
                    ['complex', 'Complex'],
                    ['deep', 'Deep Analysis'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAssistMode(val)}
                    aria-pressed={assistMode === val}
                    className={`min-h-[40px] rounded-xl border text-xs font-semibold transition ${
                      assistMode === val
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={assistLoading}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {assistLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Generating Response...
                </>
              ) : (
                'Run Pharmacy Assistant'
              )}
            </button>

            {assistError && (
              <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {assistError}
              </p>
            )}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 min-h-[220px]">
            {assistOutput ? (
              <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                {assistOutput}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center text-sm text-slate-500">
                <MessageSquareText className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-2 font-medium text-slate-700">Non-Clinical Copy &amp; Info Output</p>
                <p className="mt-1 max-w-xs text-xs">
                  Helps draft store signage, explain generic vs brand labels, or
                  prepare transparency checklists without medical advice.
                </p>
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
