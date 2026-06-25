// ---------------------------------------------------------------------------
// Build-time AI summarization.
//
// When ANTHROPIC_API_KEY is set, this rewrites weak article summaries into
// genuine 3-bullet "key takeaways" using Claude Haiku 4.5 — the cheapest model
// ($1 / 1M input, $5 / 1M output), ideal for short summarization. Without a key
// it is a no-op: the sentence-extracted summaries from fetchNews.js are used as
// is, so the build never depends on a key or the Anthropic API being reachable.
//
// This runs at build time (in fetchNews.js), not in the browser, so no key is
// ever shipped to the client.
// ---------------------------------------------------------------------------

const MODEL = 'claude-haiku-4-5';
const CONCURRENCY = 5;

/**
 * A summary is "weak" (worth regenerating) if it has fewer than 3 bullets or
 * very little total text — typical of RSS/GDELT items that only carried a
 * headline. Curated and well-described articles already have strong 3-bullet
 * summaries and are left untouched (saves tokens, avoids degrading good copy).
 */
function needsSummary(article) {
  const bullets = article.summary || [];
  if (bullets.length < 3) return true;
  return bullets.join(' ').length < 180;
}

function buildPrompt(article) {
  const excerpt = (article.summary || []).join(' ') || '(no excerpt available)';
  return `You are a news editor writing a card for a swipe-style news reader.
Summarize the article below into exactly 3 concise, factual bullet points. Each
bullet is one sentence (~15-30 words), no leading bullet characters. Focus on
concrete facts, numbers, and implications. Do not invent details beyond what the
headline and excerpt support.

Category: ${article.category}
Source: ${article.source}
Headline: ${article.headline}
Excerpt: ${excerpt}

Return ONLY a JSON array of exactly 3 strings.`;
}

/** Pull 3 bullet strings out of the model response (JSON array, else lines). */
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
      /* fall through to line parsing */
    }
  }
  return text
    .split('\n')
    .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').replace(/^["']|["']$/g, '').trim())
    .filter((l) => l.length > 15)
    .slice(0, 3);
}

/**
 * Rewrite weak summaries in place. Returns the same array (mutated) so callers
 * can `await summarizeArticles(list)` then write `list`.
 */
export async function summarizeArticles(articles) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.log(
      '[SwipeFeed] ⚠ ANTHROPIC_API_KEY not set — keeping extracted summaries. ' +
        'Set the key to generate AI-written 3-bullet summaries with Haiku 4.5.'
    );
    return articles;
  }

  let Anthropic;
  try {
    ({ default: Anthropic } = await import('@anthropic-ai/sdk'));
  } catch {
    console.warn(
      '[SwipeFeed] ⚠ @anthropic-ai/sdk not installed — run `npm i @anthropic-ai/sdk`. ' +
        'Skipping AI summaries.'
    );
    return articles;
  }

  const client = new Anthropic({ apiKey });
  const targets = articles.filter(needsSummary);
  console.log(
    `[SwipeFeed] Generating AI summaries for ${targets.length}/${articles.length} articles with ${MODEL}...`
  );

  let done = 0;
  let failed = 0;

  // Bounded concurrency — a few in flight at a time keeps the build fast
  // without hammering rate limits.
  for (let i = 0; i < targets.length; i += CONCURRENCY) {
    const batch = targets.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (article) => {
        try {
          const resp = await client.messages.create({
            model: MODEL,
            max_tokens: 400,
            messages: [{ role: 'user', content: buildPrompt(article) }],
          });
          const text = resp.content
            .filter((b) => b.type === 'text')
            .map((b) => b.text)
            .join('');
          const bullets = parseBullets(text);
          if (bullets.length >= 2) {
            article.summary = bullets;
            done++;
          } else {
            failed++;
          }
        } catch (err) {
          failed++;
          if (failed <= 3) {
            console.warn(`[SwipeFeed]   ↳ summary failed: ${err.message}`);
          }
        }
      })
    );
  }

  console.log(`[SwipeFeed] ✅ AI summaries: ${done} written, ${failed} left as-is`);
  return articles;
}
