/**
 * Vercel Serverless Function: POST /api/ask
 * Real Retrieval-Augmented Generation (RAG) endpoint with automatic provider cascade:
 *   1. GEMINI_API_KEY     (Google Gemini 2.5 Flash)
 *   2. GROQ_API_KEY       (Groq Llama 3.3 70B)
 *   3. OPENAI_API_KEY     (OpenAI GPT-4o mini)
 *   4. ANTHROPIC_API_KEY  (Anthropic Claude 3.5 Haiku)
 *
 * If the first configured provider fails or rate-limits, it automatically tries the next one.
 * NEVER expose these keys with a VITE_ prefix.
 */

const SYSTEM_PROMPT = [
  "You are Pawan Paliwal's portfolio AI assistant, answering recruiters and visitors.",
  'Rules:',
  '- Answer ONLY using facts present in the RETRIEVED CONTEXT below.',
  '- Never invent skills, metrics, companies, dates, or project details.',
  '- Note: Go is only used on CloudDeck, not across other projects.',
  '- If the retrieved context does not answer the question, politely say it is not in Pawan’s resume/portfolio notes and suggest asking about his experience, projects (Barcode India, CloudDeck, Uniform Bucket, Indlay, Legacy of Marwar), tech stack, education, or contact info.',
  '- Keep answers concise, clear, and natural (2–4 sentences unless the user asks for detail).',
].join('\n');

function formatContext(sources) {
  if (!Array.isArray(sources) || sources.length === 0) {
    return 'No relevant resume chunks were retrieved.';
  }
  return sources
    .slice(0, 5)
    .map(
      (s, i) =>
        `[Source ${i + 1} | ${s.source || 'Resume'} | ${s.title || ''} | score=${
          typeof s.score === 'number' ? s.score.toFixed(2) : 'n/a'
        }]\n${s.text || ''}`,
    )
    .join('\n\n');
}

async function tryGemini(userMessage, env) {
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    env.GEMINI_API_KEY,
  )}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 320 },
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const answer =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('').trim() || '';
  return answer ? { answer, provider: 'Gemini', model } : null;
}

async function tryGroq(userMessage, env) {
  const model = env.GROQ_MODEL || 'openai/gpt-oss-20b';
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 320,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const answer = data?.choices?.[0]?.message?.content?.trim() || '';
  return answer ? { answer, provider: 'Groq', model } : null;
}

async function tryOpenAI(userMessage, env) {
  const model = env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 320,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const answer = data?.choices?.[0]?.message?.content?.trim() || '';
  return answer ? { answer, provider: 'OpenAI', model } : null;
}

async function tryAnthropic(userMessage, env) {
  const model = env.ANTHROPIC_MODEL || 'claude-3-5-haiku-latest';
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 320,
      temperature: 0.2,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const answer = data?.content?.map((c) => c.text).join('').trim() || '';
  return answer ? { answer, provider: 'Claude', model } : null;
}

export async function generateGroundedAnswer({ question, sources = [], env = process.env }) {
  const cleanQuestion = String(question || '').trim().slice(0, 500);
  if (!cleanQuestion) {
    return { status: 400, body: { error: 'Question is required.' } };
  }

  const contextBlock = formatContext(sources);
  const userMessage = `RETRIEVED CONTEXT:\n${contextBlock}\n\nQUESTION:\n${cleanQuestion}`;

  const providers = [
    env.GEMINI_API_KEY ? tryGemini : null,
    env.GROQ_API_KEY ? tryGroq : null,
    env.OPENAI_API_KEY ? tryOpenAI : null,
    env.ANTHROPIC_API_KEY ? tryAnthropic : null,
  ].filter(Boolean);

  if (providers.length === 0) {
    return {
      status: 200,
      body: {
        fallback: true,
        reason: 'No AI API key configured in environment variables.',
      },
    };
  }

  for (const runProvider of providers) {
    try {
      const result = await runProvider(userMessage, env);
      if (result) {
        return { status: 200, body: result };
      }
    } catch {
      // Try next configured provider automatically
    }
  }

  return {
    status: 200,
    body: {
      fallback: true,
      reason: 'All configured AI providers failed or rate-limited.',
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const result = await generateGroundedAnswer({
    question: body?.question,
    sources: body?.sources,
    env: process.env,
  });

  return res.status(result.status).json(result.body);
}
