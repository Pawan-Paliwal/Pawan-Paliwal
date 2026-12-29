/**
 * Client-side Mini RAG (Retrieval-Augmented Generation) engine.
 * - Indexes Pawan Paliwal's resume & project knowledge strictly from `portfolio.js`
 * - Computes TF-IDF weighted vector embeddings (unigrams + bigrams)
 * - Ranks chunks via exact cosine similarity: dot(q, d) / (||q|| * ||d||)
 * - Zero API keys required, zero hallucinated facts, transparent source citations.
 */
import {
  additionalProjects,
  education,
  experience,
  featuredProjects,
  metrics,
  site,
  specialistServices,
} from '../data/portfolio.js';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have',
  'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall', 'should', 'can',
  'could', 'may', 'might', 'must', 'to', 'of', 'in', 'for', 'on', 'with', 'at',
  'by', 'from', 'as', 'into', 'through', 'during', 'before', 'after', 'above',
  'below', 'about', 'against', 'between', 'out', 'up', 'down', 'off', 'over',
  'under', 'and', 'but', 'or', 'nor', 'so', 'yet', 'if', 'then', 'that', 'this',
  'these', 'those', 'what', 'which', 'who', 'whom', 'how', 'when', 'where',
  'why', 'all', 'any', 'both', 'each', 'me', 'my', 'your', 'his', 'her', 'its',
  'our', 'their', 'you', 'he', 'she', 'it', 'we', 'they', 'tell', 'know', 'give',
  'show', 'list', 'please', 'some', 'much', 'many', 'more', 'most', 'very',
  'pawan', 'paliwal', 'project', 'projects', 'use', 'uses', 'used', 'using',
  'explain', 'built', 'build', 'make', 'made', 'does', 'worked', 'working',
]);

// Light synonym expansion so recruiter phrasing maps cleanly to resume vocabulary
const SYNONYMS = {
  db: ['database', 'databases', 'mysql', 'mongodb', 'sql', 'schema'],
  database: ['mysql', 'mongodb', 'sql', 'relations'],
  sql: ['mysql', 'microsoft', 'server', 'relational'],
  backend: ['node', 'express', 'api', 'apis', 'microservices', 'redis', 'kafka'],
  frontend: ['react', 'next', 'tailwind', 'html', 'css', 'ui'],
  job: ['experience', 'role', 'company', 'work', 'career'],
  jobs: ['experience', 'role', 'company', 'work', 'career'],
  work: ['experience', 'company', 'role', 'career', 'projects'],
  career: ['experience', 'prettify', 'ak', 'software'],
  college: ['education', 'degree', 'himalayan', 'institute', 'technology', 'dehradun'],
  degree: ['education', 'bachelor', 'science', 'information', 'technology'],
  study: ['education', 'degree', 'himalayan'],
  hire: ['contact', 'email', 'phone', 'mobile', 'github', 'resume'],
  reach: ['contact', 'email', 'phone', 'mobile', 'github'],
  email: ['contact', 'paliwalpawan505'],
  phone: ['contact', 'mobile', '9536395494'],
  call: ['contact', 'mobile', 'phone'],
  cloud: ['aws', 'docker', 'linux', 'vercel', 'render', 'ci', 'cd'],
  devops: ['docker', 'github', 'actions', 'aws', 'ci', 'cd', 'linux'],
  speed: ['optimize', 'optimized', 'response', 'time', '25', 'faster', 'redis'],
  performance: ['optimize', 'optimized', 'response', 'time', '25', 'faster', 'redis'],
  freelance: ['20', 'clients', 'served'],
  golang: ['go', 'clouddeck'],
  stack: ['skills', 'services', 'technologies', 'tools'],
  skills: ['services', 'technologies', 'stack', 'languages'],
  tech: ['services', 'technologies', 'stack', 'languages'],
  lms: ['uniform', 'bucket', 'learning', 'management'],
  bci: ['barcode', 'india'],
  jewellery: ['legacy', 'marwar', 'silver'],
  jewelry: ['legacy', 'marwar', 'silver'],
};

function tokenize(raw) {
  const cleaned = String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9.+#/\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return [];

  const baseTokens = cleaned
    .split(' ')
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));

  // Normalize key tech tokens
  const normalized = baseTokens.map((t) => {
    if (t === 'node.js' || t === 'nodejs') return 'node';
    if (t === 'next.js' || t === 'nextjs') return 'next';
    if (t === 'express.js' || t === 'expressjs') return 'express';
    if (t === 'react.js' || t === 'reactjs') return 'react';
    if (t === 'three.js' || t === 'threejs') return 'three';
    if (t === 'js') return 'javascript';
    if (t === 'ts') return 'typescript';
    return t;
  });

  // Add bigrams for stronger exact-phrase matching
  const bigrams = [];
  for (let i = 0; i < normalized.length - 1; i += 1) {
    bigrams.push(`${normalized[i]}_${normalized[i + 1]}`);
  }

  return [...normalized, ...bigrams];
}

function buildKnowledgeChunks() {
  const chunks = [];

  chunks.push({
    id: 'profile',
    category: 'PROFILE',
    source: 'Resume · Summary',
    title: `${site.name} — ${site.role}`,
    text: `${site.summary} ${site.summaryDetails} Key metrics: ${metrics
      .map((m) => `${m.value} ${m.label}`)
      .join(', ')}.`,
  });

  chunks.push({
    id: 'contact',
    category: 'CONTACT',
    source: 'Resume · Contact',
    title: 'Direct Contact & Resume',
    text: `You can reach ${site.name} via email at ${site.contact.email}, mobile ${site.contact.phone}, or GitHub at ${site.contact.githubLabel}. Download his resume PDF directly from the hero or contact section.`,
  });

  metrics.forEach((m) => {
    chunks.push({
      id: `metric-${m.label.toLowerCase().replace(/\s+/g, '-')}`,
      category: 'METRIC',
      source: 'By the Numbers',
      title: `${m.value} ${m.label}`,
      text: `${m.value} ${m.label} — ${m.source}.`,
    });
  });

  specialistServices.forEach((svc) => {
    const names = svc.items.map((i) => i.label).join(', ');
    chunks.push({
      id: `service-${svc.id}`,
      category: 'SKILL',
      source: `Specialist Services · ${svc.index}`,
      title: svc.title,
      text: `${svc.title}: ${svc.description} Technologies: ${names}.${
        svc.note ? ` ${svc.note}.` : ''
      } Outcome: ${svc.deliverable}.`,
    });
  });

  featuredProjects.forEach((p) => {
    chunks.push({
      id: `project-${p.title.toLowerCase().replace(/\s+/g, '-')}`,
      category: 'PROJECT',
      source: `Featured Plate · ${p.plate}`,
      title: p.title,
      url: p.url,
      text: `${p.title} (${p.displayUrl}) — ${p.type}. Role: ${p.role}. Tech stack: ${p.tech.join(
        ', ',
      )}. ${p.summary} ${p.explanations?.technical || ''}`,
    });
  });

  additionalProjects.forEach((p) => {
    chunks.push({
      id: `archive-${p.title.toLowerCase().replace(/\s+/g, '-')}`,
      category: 'ARCHIVE',
      source: `Resume Project · ${p.folio}`,
      title: p.title,
      url: p.url,
      text: `${p.title} (${p.displayUrl}) — ${p.type}. Tech stack: ${p.tech.join(
        ', ',
      )}. ${p.highlights.join(' ')}`,
    });
  });

  experience.forEach((exp) => {
    chunks.push({
      id: `exp-${exp.index}`,
      category: 'EXPERIENCE',
      source: `Work Experience · ${exp.period}`,
      title: `${exp.role} at ${exp.company}`,
      text: `${exp.role} at ${exp.company}${exp.location ? `, ${exp.location}` : ''} (${
        exp.period
      }). ${exp.bullets.join(' ')}`,
    });
  });

  education.forEach((edu) => {
    chunks.push({
      id: `edu-${edu.index}`,
      category: 'EDUCATION',
      source: `Education · ${edu.period}`,
      title: edu.degree,
      text: `${edu.degree} from ${edu.institution}, ${edu.location} (${edu.period}).`,
    });
  });

  return chunks;
}

// Build index once at module load
const CHUNKS = buildKnowledgeChunks();
const DOC_TOKENS = CHUNKS.map((c) => tokenize(`${c.title} ${c.title} ${c.text}`));

// Compute IDF across all knowledge chunks
const DF = new Map();
DOC_TOKENS.forEach((tokens) => {
  const unique = new Set(tokens);
  unique.forEach((tok) => DF.set(tok, (DF.get(tok) || 0) + 1));
});
const N = CHUNKS.length;
const IDF = (tok) => Math.log((N + 1) / ((DF.get(tok) || 0) + 1)) + 1;

function vectorize(tokens) {
  const tf = new Map();
  tokens.forEach((tok) => tf.set(tok, (tf.get(tok) || 0) + 1));
  const vec = new Map();
  let normSq = 0;
  tf.forEach((count, tok) => {
    const weight = (1 + Math.log(count)) * IDF(tok);
    vec.set(tok, weight);
    normSq += weight * weight;
  });
  return { vec, norm: Math.sqrt(normSq) || 1 };
}

const DOC_VECTORS = DOC_TOKENS.map(vectorize);

function cosineSimilarity(a, b) {
  let dot = 0;
  a.vec.forEach((val, tok) => {
    const bVal = b.vec.get(tok);
    if (bVal) dot += val * bVal;
  });
  return dot / (a.norm * b.norm);
}

function expandQueryTokens(raw) {
  const base = tokenize(raw);
  const expanded = [...base];
  base.forEach((tok) => {
    const extra = SYNONYMS[tok];
    if (extra) {
      extra.forEach((syn) => {
        if (!expanded.includes(syn)) expanded.push(syn);
      });
    }
  });
  return { base, expanded };
}

export const KNOWLEDGE_COUNT = CHUNKS.length;

export const SUGGESTED_QUESTIONS = [
  'Tell me about his experience & API impact',
  'Which project uses Go?',
  'Explain the Indlay backend architecture',
  'What did he build for Uniform Bucket?',
  'Which databases & messaging tools does he use?',
  'How can I contact or hire Pawan?',
];

/**
 * Retrieve top matching resume chunks via TF-IDF cosine similarity
 * and synthesize a concise, strictly grounded answer.
 */
export function askPortfolioRag(query, topK = 3) {
  const trimmed = String(query || '').trim();
  if (!trimmed) {
    return {
      query: '',
      answer: 'Ask anything about Pawan Paliwal’s experience, projects, tech stack, education, or contact details.',
      sources: [],
      matchedTerms: [],
      confidence: 0,
    };
  }

  const { base, expanded } = expandQueryTokens(trimmed);
  const qVec = vectorize(expanded);

  const scored = CHUNKS.map((chunk, idx) => {
    const dVec = DOC_VECTORS[idx];
    let score = cosineSimilarity(qVec, dVec);

    // Small boost when exact unigram from user's raw query appears in title
    const titleLower = chunk.title.toLowerCase();
    base.forEach((tok) => {
      if (!tok.includes('_') && tok.length > 1 && titleLower.includes(tok)) {
        score += 0.16;
      }
    });

    const docTextLower = `${chunk.title} ${chunk.text}`.toLowerCase();
    const matchedTerms = [...new Set(base.filter((t) => !t.includes('_') && docTextLower.includes(t)))];

    return {
      ...chunk,
      score: Math.min(0.99, Number(score.toFixed(3))),
      matchedTerms,
    };
  })
    .filter((item) => item.score >= 0.08)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  if (scored.length === 0) {
    return {
      query: trimmed,
      answer:
        'I only answer from Pawan Paliwal’s verified resume and project notes, and I didn’t find a match for that question. Try asking about his experience at Prettify Creative or AK Software Solutions, projects like Barcode India, CloudDeck, Uniform Bucket, or Indlay, his tech stack, education, or contact details.',
      sources: [],
      matchedTerms: [],
      confidence: 0,
    };
  }

  // Compose grounded synthesis strictly from top retrieved chunks
  const lead = scored[0];
  let answer = '';

  if (scored.length === 1) {
    answer = lead.text;
  } else if (lead.category === 'CONTACT') {
    answer = lead.text;
  } else if (lead.category === 'PROJECT' || lead.category === 'ARCHIVE') {
    answer = `${lead.title}: ${lead.text.replace(`${lead.title}`, '').replace(/^\s*\([^)]*\)\s*—\s*/, '')}`;
  } else {
    const secondary = scored[1];
    answer = `${lead.text} Also relevant (${secondary.title}): ${secondary.text}`;
  }

  // Trim overly long concatenated answers cleanly at a sentence boundary
  if (answer.length > 520) {
    const cut = answer.slice(0, 500);
    const lastPeriod = cut.lastIndexOf('.');
    answer = lastPeriod > 180 ? cut.slice(0, lastPeriod + 1) : `${cut}...`;
  }

  const allMatched = [...new Set(scored.flatMap((s) => s.matchedTerms))];

  return {
    query: trimmed,
    answer,
    sources: scored,
    matchedTerms: allMatched,
    confidence: Math.round(lead.score * 100),
  };
}
