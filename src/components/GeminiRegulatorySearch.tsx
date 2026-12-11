import { useState } from 'react';
import { ExternalLink, Globe, Loader2, Search } from 'lucide-react';

interface GroundedSource {
  title: string;
  uri: string;
}

interface GeminiRegulatorySearchProps {
  scope?: 'regulatory' | 'catalogue';
  title?: string;
  placeholder?: string;
  suggestedQueries?: string[];
  dark?: boolean;
}

export default function GeminiRegulatorySearch({
  scope = 'regulatory',
  title = 'Live Web Reference Lookup (Google Search Grounding)',
  placeholder = 'Ask about Uttar Pradesh FSDA retail pharmacy display rules or CDSCO generic guidelines...',
  suggestedQueries = [
    'Uttar Pradesh FSDA retail pharmacy Form 20 21 display guidelines',
    'CDSCO Schedule H prescription medicine dispensing rules India',
    'Cold chain storage temperature standards for insulin in pharmacies',
  ],
  dark = false,
}: GeminiRegulatorySearchProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    text: string;
    sources: GroundedSource[];
    model: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runSearch = async (textToRun: string) => {
    const trimmed = textToRun.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/gemini/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed, scope }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to fetch grounded search data right now.');
        setResult(null);
      } else {
        setResult({
          text: data.text,
          sources: Array.isArray(data.sources) ? data.sources : [],
          model: data.model || 'gemini-4-hydrogen',
        });
      }
    } catch {
      setError('Network error while contacting the search service.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  return (
    <div
      className={`rounded-3xl border p-6 ${
        dark
          ? 'border-slate-700 bg-slate-900 text-slate-100'
          : 'border-slate-200 bg-white text-slate-900 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={`text-xs font-medium ${
              dark ? 'text-teal-300' : 'text-teal-700'
            }`}
          >
            Grounded Public Information · Google Search
          </p>
          <h3 className="mt-1 font-display text-lg font-bold">{title}</h3>
        </div>
        <Globe
          className={`h-5 w-5 shrink-0 ${dark ? 'text-teal-400' : 'text-teal-700'}`}
          aria-hidden="true"
        />
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`gemini-search-${scope}`} className="sr-only">
          Search regulatory or pharmaceutical public guidance
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={`gemini-search-${scope}`}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={`min-h-[44px] w-full rounded-xl border pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              dark
                ? 'border-slate-700 bg-slate-950 text-white placeholder:text-slate-500'
                : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-500'
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Searching...
            </>
          ) : (
            'Search Web Sources'
          )}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {suggestedQueries.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setQuery(item);
              runSearch(item);
            }}
            className={`rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition ${
              dark
                ? 'border-slate-700 bg-slate-800/80 text-slate-300 hover:border-teal-500 hover:text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-teal-50'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className={`mt-4 rounded-xl border p-4 text-sm ${
            dark
              ? 'border-amber-500/40 bg-amber-950/40 text-amber-200'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {error}
        </div>
      )}

      {result && (
        <div
          className={`mt-5 rounded-2xl border p-5 ${
            dark
              ? 'border-slate-700 bg-slate-950/70'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <div className="whitespace-pre-line text-sm leading-relaxed">
            {result.text}
          </div>
          {result.sources.length > 0 && (
            <div className="mt-4 border-t border-slate-200/20 pt-3">
              <p className="text-xs font-semibold text-teal-600">
                Grounded Web Sources
              </p>
              <ul className="mt-2 flex flex-wrap gap-3">
                {result.sources.map((src) => (
                  <li key={src.uri}>
                    <a
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-xs underline underline-offset-2 ${
                        dark
                          ? 'text-teal-300 hover:text-teal-200'
                          : 'text-teal-800 hover:text-teal-600'
                      }`}
                    >
                      <span className="max-w-[240px] truncate">{src.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
