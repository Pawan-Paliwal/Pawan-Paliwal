import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { SUGGESTED_QUESTIONS, askPortfolioRag } from '../lib/miniRag.js';

export default function AskDrawer() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! Ask me anything about Pawan’s experience, projects, tech stack, or how to contact him.',
      sources: [],
      provider: null,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendQuestion = async (text) => {
    const q = (text ?? input).trim();
    if (!q || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setLoading(true);

    const localRag = askPortfolioRag(q, 3);
    let finalAnswer = localRag.answer;
    let providerLabel = 'Local RAG';

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, sources: localRag.sources }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.answer && !data.fallback) {
          finalAnswer = data.answer;
          providerLabel = `Live AI · ${data.provider}`;
        }
      }
    } catch {
      // Fallback smoothly to local Mini RAG
    }

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: finalAnswer,
        sources: localRag.sources.slice(0, 2),
        provider: providerLabel,
      },
    ]);
    setLoading(false);
  };

  return (
    <>
      {/* Sleek floating launcher button */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close Ask AI chat' : 'Open Ask AI chat'}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="btn-navy fixed bottom-5 right-5 z-[95] inline-flex items-center gap-2 px-4 py-2.5 shadow-[0_14px_36px_-8px_rgba(30,58,110,0.55)] mono-label text-[10.5px]"
      >
        {open ? (
          <>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <span className="h-2 w-2 rounded-full bg-[#39D353] animate-pulse" />
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask AI</span>
          </>
        )}
      </motion.button>

      {/* Compact, sharp slide-over chat panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Ask me anything chatbot"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-[68px] right-5 z-[95] w-[calc(100vw-2.5rem)] max-w-[360px] h-[440px] max-h-[68vh] flex flex-col border border-[#1E3A6E] bg-[#FDFCFA] shadow-[0_24px_64px_-16px_rgba(18,24,36,0.42)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#121824] text-[#F8F5EE] border-b border-[#2c384e]">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D4B578]" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg leading-none">
                    Ask About Pawan
                  </p>
                  <p className="mono-label text-[8.5px] text-[#39D353] mt-0.5 flex items-center gap-1">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#39D353]" />
                    Live AI · Gemini &amp; Groq
                  </p>
                </div>
              </div>
              <a
                href="#ask"
                onClick={() => setOpen(false)}
                className="mono-label text-[8.5px] text-[#D4B578] hover:text-white inline-flex items-center gap-1 border border-[#2c384e] px-2 py-1"
              >
                <span>Full RAG</span>
                <ArrowDown className="h-2.5 w-2.5" aria-hidden="true" />
              </a>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-[#F8F5EE]">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] px-3 py-2 text-[12.5px] leading-relaxed border ${
                      msg.role === 'user'
                        ? 'bg-[#1E3A6E] border-[#1E3A6E] text-white'
                        : 'bg-[#FDFCFA] border-[#DDD8CE] text-[#161614]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {(msg.provider || msg.sources?.length > 0) && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {msg.provider && (
                        <span className="mono-label text-[8px] text-[#1E3A6E] bg-[#EDF1F8] border border-[#1E3A6E]/20 px-1.5 py-0.5">
                          {msg.provider}
                        </span>
                      )}
                      {msg.sources?.map((s) => (
                        <span
                          key={s.id}
                          className="mono-label text-[8px] text-[#9B7E46] bg-[#F6F1E6] border border-[#9B7E46]/30 px-1.5 py-0.5"
                        >
                          {s.title} · {s.score.toFixed(2)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="border border-[#DDD8CE] bg-[#FDFCFA] px-3 py-2 mono-label text-[10px] text-[#1E3A6E] animate-pulse">
                    Thinking with live AI...
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Clean wrapped quick prompt chips (NO ugly horizontal scrollbar!) */}
            <div className="px-3 py-2 border-t border-[#DDD8CE] bg-[#FDFCFA] flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.slice(0, 3).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="border border-[#DDD8CE] bg-[#F8F5EE] px-2 py-1 text-[10px] text-[#4F4B44] hover:border-[#1E3A6E] hover:bg-[#EDF1F8] hover:text-[#1E3A6E] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="flex border-t border-[#DDD8CE] bg-[#FDFCFA]"
            >
              <label htmlFor="ask-drawer-input" className="sr-only">
                Type your question
              </label>
              <input
                id="ask-drawer-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything from resume..."
                className="flex-1 px-3 py-2.5 text-[13px] bg-transparent text-[#161614] placeholder:text-[#6F6A60] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send question"
                className="btn-navy px-4 flex items-center justify-center disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
