// ---------------------------------------------------------------------------
// Build-time summarization — makes "Key Takeaways" genuinely informative.
//
// For every article with a thin summary, we fetch the real article text and:
//   • with ANTHROPIC_API_KEY set → ask Claude Haiku 4.5 for 3 specific,
//     fact-rich bullets (the cheapest model, $1/$5 per MTok);
//   • without a key → extract the article's own lead sentences, which is far
//     better than the one-line RSS blurb we'd otherwise show.
//
// Runs at build time only — no key is ever shipped to the browser, and a flaky
// page or missing key just leaves the existing summary in place.
// ---------------------------------------------------------------------------

const MODEL = 'claude-haiku-4-5';
const CONCURRENCY = 5;
const FETCH_TIMEOUT_MS = 7000;
const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

/** A summary is "weak" (worth regenerating) if it's short or under 3 bullets. */
function needsSummary(article) {
  const bullets = article.summary || [];
  if (bullets.length < 3) return true;
  return bullets.join(' ').length < 200;
}

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&#x27;/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x2019;|&#8217;/gi, '’')
    .replace(/&#\d+;/g, ' ');
}

const BOILERPLATE = /cookie|subscri(be|ption)|premium stories|unlock|first day first show|today'?s cache|continue reading|data point|health matters|books of the week|on books|sign up|newsletter|advertisement|all rights reserved|read more|follow us|terms of service|privacy policy|getty images|photograph:|photo credit|file photo|representational purpose|already a (subscriber|member)|create an account|free trial|e-?paper|download of the top|sign in to/i;
// Navigation / chrome text that leaks from menu-heavy sites (e.g. cyber.gov.au).
const NAV = /\b(menu|navigation|skip to|sub ?menu|expand|collapse|sign in|log ?in|search for|breadcrumb|toggle|footer|sitemap|accessibility|main content)\b/i;

/** Looks like a real prose sentence/paragraph (not a nav blob). */
function isProse(text) {
  if (NAV.test(text) || BOILERPLATE.test(text)) return false;
  const words = text.split(/\s+/);
  if (words.length < 8) return false;
  // Nav blobs have lots of Capitalised short link-words; prose mostly doesn't.
  const capRuns = words.filter((w) => /^[A-Z][a-z]+$/.test(w)).length;
  return capRuns / words.length < 0.4;
}

/** Narrow page HTML to its main article container when one exists. */
function mainContent(html) {
  const art = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  if (art) return art[1];
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (main) return main[1];
  return html;
}

/** Fetch a page and pull readable body text out of its <p> tags. */
async function fetchArticleText(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': BROWSER_UA },
    });
    clearTimeout(timer);
    if (!res.ok) return '';
    const html = await res.text();

    const paras = [...mainContent(html).matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((m) => decodeEntities(m[1].replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim())
      .filter((p) => p.length > 60 && isProse(p));

    return paras.join(' ').slice(0, 1800);
  } catch {
    return '';
  }
}

/** Split body text into clean, substantive prose sentences. */
function toSentences(text) {
  return (text || '')
    .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 45 && s.length < 320 && isProse(s));
}

function buildPrompt(article, body) {
  return `You are a news editor writing the "Key Takeaways" for a swipe-style news reader.
Write exactly 3 bullet points that tell the reader the most important, specific things
to know — concrete facts, numbers, names, dates, and why it matters. Each bullet is one
sentence (~15-30 words), no leading bullet characters. Do NOT just restate the headline;
add substance. Only use information supported by the text provided.

Category: ${article.category}
Source: ${article.source}
Headline: ${article.headline}
Article text: ${body || (article.summary || []).join(' ') || '(only the headline is available)'}

Return ONLY a JSON array of exactly 3 strings.`;
}

function parseBullets(text) {
  const match = text.match(/\[[\s\S]*\]/);
  if (match) {
    try {
      const arr = JSON.parse(match[0]);
      if (Array.isArray(arr)) {
        const bullets = arr.map((x) => String(x).trim()).filter(Boolean);
        if (bullets.length) return bullets.slice(0, 3);
      }
    } catch {
      /* fall through */
    }
  }
  return text
    .split('\n')
    .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').replace(/^["']|["']$/g, '').trim())
    .filter((l) => l.length > 15)
    .slice(0, 3);
}

async function runPool(items, worker) {
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    await Promise.all(items.slice(i, i + CONCURRENCY).map(worker));
  }
}

export async function summarizeArticles(articles) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const targets = articles.filter(needsSummary);
  if (targets.length === 0) return articles;

  let Anthropic = null;
  if (apiKey) {
    try {
      ({ default: Anthropic } = await import('@anthropic-ai/sdk'));
    } catch {
      console.warn('[SwipeFeed] ⚠ @anthropic-ai/sdk not installed — falling back to extracted summaries.');
    }
  } else {
    console.log('[SwipeFeed] ⚠ ANTHROPIC_API_KEY not set — building summaries from article text (set the key for AI-written takeaways).');
  }

  const client = Anthropic ? new Anthropic({ apiKey }) : null;
  console.log(
    `[SwipeFeed] Enriching summaries for ${targets.length} articles${client ? ` with ${MODEL}` : ' from article text'}...`
  );

  let aiCount = 0;
  let extractCount = 0;

  await runPool(targets, async (article) => {
    const body = article.sourceUrl ? await fetchArticleText(article.sourceUrl) : '';

    // AI path: substantive bullets from the body (or headline if body failed).
    if (client) {
      try {
        const resp = await client.messages.create({
          model: MODEL,
          max_tokens: 400,
          messages: [{ role: 'user', content: buildPrompt(article, body) }],
        });
        const text = resp.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
        const bullets = parseBullets(text);
        if (bullets.length >= 2) {
          article.summary = bullets;
          aiCount++;
          return;
        }
      } catch (err) {
        if (aiCount + extractCount < 3) console.warn(`[SwipeFeed]   ↳ AI summary failed: ${err.message}`);
      }
    }

    // No-key (or AI-failed) path: use the article's own lead sentences.
    const sentences = toSentences(body);
    if (sentences.length >= 2) {
      article.summary = sentences.slice(0, 3);
      extractCount++;
    }
  });

  // Final safety pass: strip junk bullets (captions, "continue reading", promos,
  // nav, pipe-delimited captions) from EVERY summary — extraction or RSS origin.
  // If a summary is fully junk, fall back to the headline so a card is never blank.
  for (const a of articles) {
    if (!Array.isArray(a.summary)) continue;
    const cleaned = a.summary
      .map((b) => (b || '').trim())
      .filter((b) => b.length > 25 && isProse(b) && !/\s\|\s/.test(b));
    a.summary = cleaned.length ? cleaned.slice(0, 3) : [a.headline];
  }

  console.log(`[SwipeFeed] ✅ Summaries: ${aiCount} AI-written, ${extractCount} extracted from article text`);
  return articles;
}
