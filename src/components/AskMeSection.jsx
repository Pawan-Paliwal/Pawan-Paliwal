import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Database,
  FileSearch,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  KNOWLEDGE_COUNT,
  SUGGESTED_QUESTIONS,
  askPortfolioRag,
} from '../lib/miniRag.js';
import SectionHeader from './SectionHeader.jsx';
import { Reveal } from './Reveal.jsx';

function HighlightedText({ text, terms }) {
  if (!terms?.length) return text;
  const escaped = terms
    .filter((t) => t.length > 1)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!escaped.length) return text;

  const splitRegex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const matchRegex = new RegExp(`^(${escaped.join('|')})$`, 'i');
  const parts = text.split(splitRegex);
  return parts.map((part, i) =>
    matchRegex.test(part) ? (
      <mark
        key={i}
        className="bg-[#EDF1F8] text-[#1E3A6E] font-medium px-1 rounded-[2px] border border-[#1E3A6E]/20"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}

export default function AskMeSection({ compact = false }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(() => ({
    ...askPortfolioRag('Explain the Indlay backend architecture'),
    provider: 'Local RAG',
  }));
  const [stage, setStage] = useState('done');

  const runSearch = async (question) => {
    const q = (question ?? input).trim();
    if (!q) return;
    setInput(q);
    setStage('retrieving');

    // Step 1: Retrieve top matching resume chunks via local TF-IDF cosine similarity
    const localRag = askPortfolioRag(q, 3);

    // Step 2: Send retrieved context to real LLM endpoint (/api/ask) if configured
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          sources: localRag.sources,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.answer && !data.fallback) {
          setResult({
            ...localRag,
            answer: data.answer,
            provider: `Live AI · ${data.provider}`,
          });
          setStage('done');
          return;
        }
      }
    } catch {
      // Seamless fallback to local Mini RAG
    }

    setResult({
      ...localRag,
      provider: 'Local RAG',
    });
    setStage('done');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(input);
  };

  const isLive = result.provider?.startsWith('Live AI');

  return (
    <section
      id="ask"
      className={
        compact
          ? 'relative h-full'
          : 'relative mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-16'
      }
    >
      {!compact && (
        <SectionHeader
          index="03B"
          label="AI & Retrieval Demo"
          title="Ask Me Anything &"
          italicWord="Mini RAG"
          meta={`${KNOWLEDGE_COUNT} Indexed Chunks`}
        />
      )}

      <Reveal className="folio-corners h-full border border-[#DDD8CE] bg-[#FDFCFA] shadow-[0_20px_50px_-24px_rgba(30,58,110,0.14)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#DDD8CE] bg-[#121824] text-[#F8F5EE]">
          <div className="flex items-center gap-2.5 mono-label text-[10px]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4B578]" aria-hidden="true" />
            <span>{compact ? 'ASK ME ANYTHING · MINI RAG' : 'TF-IDF RETRIEVAL + LIVE LLM GENERATION (/API/ASK)'}</span>
          </div>
          <span
            className={`mono-label text-[9.5px] px-2 py-0.5 border ${
              isLive
                ? 'border-[#39D353]/60 text-[#39D353]'
                : 'border-[#9aa5b8]/40 text-[#D4B578]'
            }`}
          >
            {result.provider || 'Local RAG'}
          </span>
        </div>

        <div className={compact ? 'grid grid-cols-1' : 'grid grid-cols-1 lg:grid-cols-12'}>
          <div className={`${compact ? 'p-3.5 sm:p-4' : 'lg:col-span-6 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r'} border-[#DDD8CE] flex flex-col justify-between gap-4`}>
            <div>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="rag-search-input" className="sr-only">
                  Ask a question about Pawan Paliwal
                </label>
                <input
                  id="rag-search-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={compact ? 'Ask about Pawan’s projects, skills, or experience...' : 'Ask about projects, APIs, databases, Go, AWS, contact...'}
                  className={`min-w-0 flex-1 border border-[#BDB6A8] bg-[#F8F5EE] px-3 ${compact ? 'py-2 text-xs' : 'py-3 text-sm'} text-[#161614] placeholder:text-[#6F6A60] focus:border-[#1E3A6E] focus:outline-none`}
                />
                <button
                  type="submit"
                  disabled={stage === 'retrieving'}
                  className={`btn-navy inline-flex items-center justify-center gap-2 px-4 ${compact ? 'py-2 text-[9px]' : 'py-3 text-[10.5px]'} mono-label shrink-0 disabled:opacity-60`}
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{stage === 'retrieving' ? 'Thinking' : 'Ask'}</span>
                </button>
              </form>

              <div className={compact ? 'mt-2.5' : 'mt-4'}>
                <p className="mono-label text-[9.5px] text-[#6F6A60] mb-2">
                  Try a recruiter question
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.slice(0, compact ? 2 : undefined).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => runSearch(q)}
                      className={`border border-[#DDD8CE] bg-[#F8F5EE] ${compact ? 'px-2 py-1 text-[10px]' : 'px-2.5 py-1.5 text-[11.5px]'} text-[#4F4B44] hover:border-[#1E3A6E] hover:bg-[#EDF1F8] hover:text-[#1E3A6E] transition-colors text-left`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`${compact ? 'mt-3 pt-3' : 'mt-5 pt-4'} border-t border-[#DDD8CE]`}>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="mono-label text-[10px] text-[#9B7E46] font-semibold">
                    {isLive ? 'AI-Generated Grounded Answer' : 'Grounded Answer'}
                  </span>
                  {result.confidence > 0 && (
                    <span className="mono-label text-[9.5px] text-[#1E3A6E] bg-[#EDF1F8] border border-[#1E3A6E]/20 px-2 py-0.5 tabular-nums">
                      Top match: {(result.confidence / 100).toFixed(2)} cosine
                    </span>
                  )}
                </div>

                <motion.div
                  key={`${result.query}-${stage}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className={`border-l-2 border-[#1E3A6E] bg-[#F8F5EE] ${compact ? 'p-3' : 'p-4'}`}
                >
                  {stage === 'retrieving' ? (
                    <p className="mono-label text-[10.5px] text-[#1E3A6E] animate-pulse">
                      Retrieving top chunks → generating grounded AI answer...
                    </p>
                  ) : (
                    <p className={`${compact ? 'line-clamp-2 text-xs' : 'text-sm sm:text-[15px]'} leading-[1.6] text-[#161614]`}>
                      <HighlightedText
                        text={result.answer}
                        terms={result.matchedTerms}
                      />
                    </p>
                  )}
                </motion.div>
              </div>
            </div>

            <div className={`flex flex-wrap items-center justify-between gap-2 ${compact ? 'pt-2 text-[8px]' : 'pt-3 text-[9.5px]'} border-t border-[#DDD8CE] mono-label text-[#6F6A60]`}>
              <span className="inline-flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-[#1E3A6E]" aria-hidden="true" />
                {isLive
                  ? 'Connected securely via /api/ask'
                  : 'Add GEMINI_API_KEY in .env to enable live LLM'}
              </span>
              {!compact && <span>Gemini · Groq · OpenAI · Claude</span>}
            </div>
          </div>

          <div className={`${compact ? 'px-4 pb-4 sm:px-5 sm:pb-5' : 'lg:col-span-6 p-6 sm:p-7'} bg-[#F8F5EE]/75`}>
            {compact ? (
              <details className="border-t border-[#DDD8CE] pt-3">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-2 mono-label text-[9px] text-[#1E3A6E] font-semibold">
                  <span className="inline-flex items-center gap-2">
                    <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                    Retrieved source matches ({result.sources.length})
                  </span>
                  <span className="text-[#6F6A60]">Expand</span>
                </summary>
                <div className="mt-3 space-y-2">
                  {result.sources.map((src, idx) => (
                    <div key={src.id} className="border border-[#DDD8CE] bg-[#FDFCFA] p-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="mono-label text-[9px] text-[#9B7E46]">
                          #{idx + 1} · {src.source}
                        </span>
                        <span className="mono-label text-[9px] text-[#1E3A6E]">
                          {src.score.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base text-[#161614]">{src.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4F4B44] line-clamp-3">
                        <HighlightedText text={src.text} terms={src.matchedTerms} />
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            ) : (
            <div>
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#DDD8CE]">
              <span className="mono-label text-[10px] text-[#1E3A6E] font-semibold inline-flex items-center gap-2">
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                Retrieved Sources (Top {compact ? 2 : 3})
              </span>
              <span className="mono-label text-[9.5px] text-[#6F6A60]">
                Similarity Score
              </span>
            </div>

            {result.sources.length === 0 ? (
              <div className="border border-dashed border-[#BDB6A8] bg-[#FDFCFA] p-6 text-center">
                <p className="text-sm text-[#4F4B44]">
                  No resume chunks matched this query above the relevance threshold.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {result.sources.map((src, idx) => (
                  <motion.div
                    key={src.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.06 }}
                    className={`border border-[#DDD8CE] bg-[#FDFCFA] ${compact ? 'p-3' : 'p-4'} hover:border-[#1E3A6E] transition-colors`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="mono-label text-[9.5px] text-[#9B7E46] font-medium">
                          #{idx + 1} · {src.source}
                        </span>
                        <h4 className={`font-display ${compact ? 'text-lg' : 'text-xl'} leading-tight text-[#161614] mt-0.5`}>
                          {src.title}
                        </h4>
                      </div>
                      <span className="mono-label text-[10px] font-semibold text-[#1E3A6E] shrink-0 tabular-nums">
                        {src.score.toFixed(2)}
                      </span>
                    </div>

                    <div className="mt-2.5 h-[3px] w-full bg-[#DDD8CE] overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: Math.min(1, src.score) }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        className="h-full origin-left bg-gradient-to-r from-[#1E3A6E] to-[#9B7E46]"
                      />
                    </div>

                    <p className={`${compact ? 'mt-2 line-clamp-3' : 'mt-3'} text-xs leading-relaxed text-[#4F4B44]`}>
                      <HighlightedText
                        text={src.text}
                        terms={src.matchedTerms}
                      />
                    </p>

                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 mono-label text-[9.5px] text-[#1E3A6E] hover:text-[#9B7E46] transition-colors"
                      >
                        <span>Open source site</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
            </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
