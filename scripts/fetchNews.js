import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { summarizeArticles } from './summarize.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'src', 'data', 'liveArticles.json');
const FALLBACK_PATH = path.join(PROJECT_ROOT, 'scripts', 'fallbackArticles.json');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Fetch with a timeout (default 5s). Returns null on failure instead of throwing.
 */
async function safeFetch(url, timeoutMs = 5000, headers = {}) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(url, { signal: controller.signal, headers });
    clearTimeout(timer);
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  }
}

// A browser-like User-Agent. Several lifestyle publishers (Hearst/Cloudflare)
// reject requests from the default Node fetch agent, so RSS pulls send this.
const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

/**
 * Try to extract the og:image meta tag from an HTML page.
 */
async function extractOgImage(url) {
  try {
    const res = await safeFetch(url, 5000);
    if (!res) return null;
    const html = await res.text();
    // Match <meta property="og:image" content="..."> in various formats
    const match = html.match(
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i
    ) || html.match(
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i
    );
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

/**
 * Extract the domain name from a URL string.
 */
function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'unknown';
  }
}

/**
 * Convert an ISO timestamp or Unix epoch (seconds) to a relative time string.
 */
function relativeTime(input) {
  let date;
  if (typeof input === 'number') {
    // Unix epoch in seconds
    date = new Date(input * 1000);
  } else {
    date = new Date(input);
  }
  if (isNaN(date.getTime())) return '1d ago';

  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

/**
 * Convert an ISO string / date string / Unix epoch (seconds) to a stable ISO
 * timestamp. Used for `publishedAt`, which the feed algorithm decays for
 * freshness ranking. Falls back to "now" when the input can't be parsed.
 */
function toISO(input) {
  const date = typeof input === 'number' ? new Date(input * 1000) : new Date(input);
  return isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

/** Pause helper — used to space out GDELT requests (it rate-limits hard). */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Estimate read time in minutes from text length.
 */
function estimateReadTime(text) {
  if (!text) return 2;
  const len = text.length;
  if (len < 200) return 2;
  if (len <= 500) return 3;
  return 4;
}

/**
 * Turn a paragraph of text into 1-3 bullet-point sentences.
 */
function makeBullets(text, maxBullets = 3) {
  if (!text) return [];
  // Split on sentence-ending punctuation, filter empties
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);
  return sentences.slice(0, maxBullets);
}

/**
 * Generate a short MD5-ish hash from a string (used for GNews IDs).
 */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash).toString(36);
}

/**
 * Pick relevance goals based on category.
 */
function pickRelevanceGoals(category) {
  switch (category) {
    case 'Deep Tech & AI':
      return ['career', 'skills'];
    case 'Defense & Cyber Intel':
      return ['security', 'career'];
    case 'India & Tamil Nadu':
      return ['local', 'economy'];
    case 'London & UK':
      return ['local', 'economy'];
    case 'Lifestyle & Wellness':
      return ['lifestyle', 'general'];
    default:
      return ['general'];
  }
}

/**
 * Pick a discover reason.
 */
function pickDiscoverReason(trending, source) {
  if (trending) return 'Trending globally';
  if (source === 'Reddit via Hacker News') return 'Most discussed';
  return 'Verified source';
}

// ---------------------------------------------------------------------------
// Source 1: Hacker News Firebase API — Deep Tech & AI
// ---------------------------------------------------------------------------

async function fetchHackerNews() {
  console.log('[SwipeFeed] Fetching from Hacker News...');

  const topRes = await safeFetch(
    'https://hacker-news.firebaseio.com/v0/topstories.json',
    10000
  );
  if (!topRes) throw new Error('Failed to fetch HN top stories');

  const allIds = await topRes.json();
  const ids = allIds.slice(0, 15);

  // Fetch story details in parallel
  const storyPromises = ids.map(async (id) => {
    const res = await safeFetch(
      `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
      8000
    );
    if (!res) return null;
    return res.json();
  });

  const stories = (await Promise.all(storyPromises)).filter(Boolean);

  // Filter to stories with a URL
  const withUrl = stories.filter((s) => s.url);

  // Extract og:images in parallel (with 5s timeout each)
  const articles = await Promise.all(
    withUrl.map(async (s) => {
      const image = await extractOgImage(s.url);
      const trending = (s.score || 0) > 200;
      const title = s.title || '';

      // Build 1-3 summary bullets from the title
      const bullets = [];
      if (title.length > 0) {
        bullets.push(title);
      }
      if (s.text) {
        // Strip HTML from optional text field
        const plain = s.text.replace(/<[^>]*>/g, '').trim();
        const extra = makeBullets(plain, 2);
        bullets.push(...extra);
      }

      return {
        id: `hn_${s.id}`,
        headline: title,
        source: extractDomain(s.url),
        sourceUrl: s.url,
        category: 'Deep Tech & AI',
        timestamp: relativeTime(s.time),
        publishedAt: toISO(s.time),
        readTimeMinutes: estimateReadTime(s.text || title),
        image,
        trending,
        discoverReason: pickDiscoverReason(trending, 'Hacker News'),
        relevanceGoals: pickRelevanceGoals('Deep Tech & AI'),
        summary: bullets.slice(0, 3),
      };
    })
  );

  console.log(`[SwipeFeed]   ↳ Got ${articles.length} articles from Hacker News`);
  return articles;
}

// ---------------------------------------------------------------------------
// Source 2: GDELT 2.0 DOC API — Defense & Cyber Intel, India & Tamil Nadu,
//   London & UK. Free, key-less, ~100 languages, 15-min refresh, and returns a
//   `socialimage` per article. Best-effort: GDELT rate-limits aggressively
//   (HTTP 429), so failures are non-fatal — the authoritative RSS feeds and
//   curated seed set guarantee each pillar stays populated regardless.
// ---------------------------------------------------------------------------

const GDELT_QUERIES = [
  {
    q: '(cybersecurity OR "zero trust" OR "cyber advisory" OR "sovereign defense") sourcelang:eng',
    category: 'Defense & Cyber Intel',
  },
  {
    q: '(India OR Chennai OR "Tamil Nadu") (technology OR semiconductor OR infrastructure OR economy) sourcelang:eng',
    category: 'India & Tamil Nadu',
  },
  {
    q: '(London OR "United Kingdom") (economy OR technology OR transport OR housing) sourcelang:eng',
    category: 'London & UK',
  },
];

/** GDELT `seendate` looks like `20260625T143000Z` — turn it into ISO. */
function gdeltDateToISO(seendate) {
  if (!seendate) return new Date().toISOString();
  const iso = seendate.replace(
    /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
    '$1-$2-$3T$4:$5:$6Z'
  );
  return toISO(iso);
}

async function fetchGDELT() {
  console.log('[SwipeFeed] Fetching from GDELT...');
  const out = [];

  for (const { q, category } of GDELT_QUERIES) {
    const url =
      'https://api.gdeltproject.org/api/v2/doc/doc?query=' +
      encodeURIComponent(q) +
      '&mode=ArtList&format=json&maxrecords=6&sort=DateDesc';
    const res = await safeFetch(url, 12000, { 'User-Agent': BROWSER_UA });

    if (!res) {
      console.warn(
        `[SwipeFeed]   ↳ GDELT unavailable (likely rate-limited) for "${category}"`
      );
      await sleep(1200);
      continue;
    }

    let data;
    try {
      data = await res.json();
    } catch {
      console.warn(`[SwipeFeed]   ↳ GDELT returned non-JSON for "${category}"`);
      await sleep(1200);
      continue;
    }

    let count = 0;
    for (const a of data.articles || []) {
      if (!a.url || !a.title) continue;
      out.push({
        id: `gd_${simpleHash(a.url)}`,
        headline: a.title,
        source: a.domain ? a.domain.replace(/^www\./, '') : extractDomain(a.url),
        sourceUrl: a.url,
        category,
        timestamp: relativeTime(gdeltDateToISO(a.seendate)),
        publishedAt: gdeltDateToISO(a.seendate),
        readTimeMinutes: 3,
        image: a.socialimage || null,
        trending: false,
        discoverReason: 'Global signal',
        relevanceGoals: pickRelevanceGoals(category),
        summary: [a.title],
      });
      count++;
    }
    console.log(`[SwipeFeed]   ↳ Got ${count} articles for "${category}" (GDELT)`);
    await sleep(1200); // be polite — spacing cuts GDELT 429s
  }

  return out;
}

// ---------------------------------------------------------------------------
// Source 3: HN Algolia Search — Reddit-sourced posts
// ---------------------------------------------------------------------------

async function fetchRedditViaHN() {
  console.log('[SwipeFeed] Fetching Reddit-sourced posts from HN Algolia...');

  const url =
    'https://hn.algolia.com/api/v1/search?query=reddit.com&tags=story&hitsPerPage=8';
  const res = await safeFetch(url, 10000);
  if (!res) throw new Error('Failed to fetch HN Algolia');

  const data = await res.json();
  const hits = data.hits || [];

  const articles = await Promise.all(
    hits
      .filter((h) => h.url)
      .map(async (h) => {
        const title = (h.title || '').toLowerCase();
        let category = 'Deep Tech & AI'; // default

        if (/security|hack|cyber|vulnerabilit|encrypt/i.test(title)) {
          category = 'Defense & Cyber Intel';
        } else if (/\bai\b|ml\b|llm|gpu|model|train|inference/i.test(title)) {
          category = 'Deep Tech & AI';
        }

        const trending = (h.points || 0) > 150;
        const image = await extractOgImage(h.url);

        return {
          id: `hnr_${h.objectID}`,
          headline: h.title || '',
          source: 'Reddit via Hacker News',
          sourceUrl: h.url,
          category,
          timestamp: relativeTime(h.created_at),
          publishedAt: toISO(h.created_at),
          readTimeMinutes: 3,
          image,
          trending,
          discoverReason: pickDiscoverReason(trending, 'Reddit via Hacker News'),
          relevanceGoals: pickRelevanceGoals(category),
          summary: [h.title || 'Reddit discussion trending on Hacker News'],
        };
      })
  );

  console.log(
    `[SwipeFeed]   ↳ Got ${articles.length} Reddit-sourced articles`
  );
  return articles;
}

// ---------------------------------------------------------------------------
// Source 3: Authoritative publisher RSS feeds — all pillars.
//   Key-less and reliable. These are the backbone for the non-tech pillars now
//   that GNews is gone: ASD/ACSC for defence, The Hindu for India/Tamil Nadu,
//   The Guardian for London/UK, and a broad lifestyle mix. Images come from the
//   feeds' own media:content / enclosure tags (the spec's "media enclosures");
//   feeds without images fall through to the typography card layout.
// ---------------------------------------------------------------------------

const RSS_FEEDS = [
  // Defense & Cyber Intel — official ASD/ACSC feeds (the spec's showcase source).
  { url: 'https://www.cyber.gov.au/rss/advisories', source: 'ASD Advisories', category: 'Defense & Cyber Intel', reason: 'Official advisory', perFeed: 4 },
  { url: 'https://www.cyber.gov.au/rss/alerts', source: 'ASD Alerts', category: 'Defense & Cyber Intel', reason: 'Official alert', perFeed: 4 },

  // India & Tamil Nadu — The Hindu national + dedicated Tamil Nadu regional.
  { url: 'https://www.thehindu.com/news/national/feeder/default.rss', source: 'The Hindu', category: 'India & Tamil Nadu', reason: 'Verified source', perFeed: 4 },
  { url: 'https://www.thehindu.com/news/national/tamil-nadu/feeder/default.rss', source: 'The Hindu · Tamil Nadu', category: 'India & Tamil Nadu', reason: 'Tamil Nadu regional', perFeed: 4 },
  { url: 'https://www.thehindu.com/sci-tech/technology/feeder/default.rss', source: 'The Hindu · Tech', category: 'India & Tamil Nadu', reason: 'Verified source', perFeed: 3 },

  // London & UK — The Guardian UK news + technology.
  { url: 'https://www.theguardian.com/uk-news/rss', source: 'The Guardian · UK', category: 'London & UK', reason: 'Verified source', perFeed: 5 },
  { url: 'https://www.theguardian.com/uk/technology/rss', source: 'The Guardian · Tech', category: 'London & UK', reason: 'Verified source', perFeed: 3 },

  // Lifestyle & Wellness — broad live-only mix (fitness, food, travel, life/style).
  // Hearst feeds (Men's Health/Journal) sit behind Cloudflare and occasionally
  // serve a bot challenge, so Breaking Muscle anchors the fitness angle.
  { url: 'https://www.menshealth.com/rss/all.xml/', source: "Men's Health", category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 3, ua: true },
  { url: 'https://www.mensjournal.com/feed/', source: "Men's Journal", category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 3, ua: true },
  { url: 'https://breakingmuscle.com/feed/', source: 'Breaking Muscle', category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 3, ua: true },
  { url: 'https://www.theguardian.com/lifeandstyle/rss', source: 'The Guardian', category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 3 },
  { url: 'https://www.theguardian.com/food/rss', source: 'Guardian Food', category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 2 },
  { url: 'https://www.theguardian.com/travel/rss', source: 'Guardian Travel', category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 2 },
  { url: 'https://lifehacker.com/feed/rss', source: 'Lifehacker', category: 'Lifestyle & Wellness', reason: 'Fresh in Lifestyle', perFeed: 3 },
];

/** Decode XML/HTML entities and unwrap CDATA sections. */
function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&#x27;/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

/** Strip HTML tags and collapse whitespace. */
function stripTags(str) {
  return str.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Pull the first usable image URL out of an RSS <item> block. */
function extractRssImage(itemXml) {
  const match =
    itemXml.match(/<media:content[^>]+url=["']([^"']+)["']/i) ||
    itemXml.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i) ||
    itemXml.match(
      /<enclosure[^>]+url=["']([^"']+\.(?:jpe?g|png|webp)[^"']*)["']/i
    ) ||
    itemXml.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? decodeEntities(match[1]) : null;
}

async function fetchRssArticles() {
  console.log('[SwipeFeed] Fetching from RSS feeds...');
  const articles = [];

  for (const feed of RSS_FEEDS) {
    const headers = feed.ua ? { 'User-Agent': BROWSER_UA } : {};
    const res = await safeFetch(feed.url, 10000, headers);
    if (!res) {
      console.warn(`[SwipeFeed]   ↳ RSS request failed for ${feed.source}`);
      continue;
    }

    const xml = await res.text();
    const items = xml
      .split(/<item[\s>]/i)
      .slice(1)
      .map((chunk) => chunk.split(/<\/item>/i)[0])
      .slice(0, feed.perFeed || 3);

    let count = 0;
    for (const item of items) {
      const titleM = item.match(/<title>([\s\S]*?)<\/title>/i);
      const linkM =
        item.match(/<link>([\s\S]*?)<\/link>/i) ||
        item.match(/<link[^>]*href=["']([^"']+)["']/i);
      const descM =
        item.match(/<description>([\s\S]*?)<\/description>/i) ||
        item.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/i);
      const dateM = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);

      // Decode entities/CDATA BEFORE stripping tags — some feeds (e.g. The Hindu)
      // wrap every field in CDATA, which a naive tag-strip would erase entirely.
      const headline = titleM ? stripTags(decodeEntities(titleM[1])) : '';
      const link = linkM ? decodeEntities(linkM[1]) : '';
      if (!headline || !link) continue;

      const pubDate = dateM ? decodeEntities(dateM[1]) : Date.now();
      const descPlain = descM ? stripTags(decodeEntities(descM[1])) : '';
      const bullets = makeBullets(descPlain, 3);
      if (bullets.length === 0) bullets.push(headline);

      articles.push({
        id: `rss_${simpleHash(link)}`,
        headline,
        source: feed.source,
        sourceUrl: link,
        category: feed.category,
        timestamp: relativeTime(pubDate),
        publishedAt: toISO(pubDate),
        readTimeMinutes: estimateReadTime(descPlain),
        image: extractRssImage(item),
        trending: false,
        discoverReason: feed.reason || 'Verified source',
        relevanceGoals: pickRelevanceGoals(feed.category),
        summary: bullets.slice(0, 3),
      });
      count++;
    }
    console.log(`[SwipeFeed]   ↳ Got ${count} from ${feed.source} (${feed.category})`);
  }

  return articles;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  console.log('[SwipeFeed] ── Starting article fetch ──');

  const results = [];

  // Source 1: Hacker News — Deep Tech & AI
  try {
    results.push(...(await fetchHackerNews()));
  } catch (err) {
    console.error(`[SwipeFeed] ✖ Hacker News failed: ${err.message}`);
  }

  // Source 2: GDELT — Defense, India/Tamil Nadu, London (best-effort, key-less)
  try {
    results.push(...(await fetchGDELT()));
  } catch (err) {
    console.error(`[SwipeFeed] ✖ GDELT failed: ${err.message}`);
  }

  // Source 3: Authoritative RSS — all pillars (ASD, The Hindu, Guardian, lifestyle)
  try {
    results.push(...(await fetchRssArticles()));
  } catch (err) {
    console.error(`[SwipeFeed] ✖ RSS feeds failed: ${err.message}`);
  }

  // Source 4: Reddit via HN Algolia — extra Deep Tech / Defense discussion
  try {
    results.push(...(await fetchRedditViaHN()));
  } catch (err) {
    console.error(`[SwipeFeed] ✖ Reddit/HN Algolia failed: ${err.message}`);
  }

  // Ensure output directory exists
  const outputDir = path.dirname(OUTPUT_PATH);
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  // Curated articles are demo/seed content with hardcoded "Nh ago" timestamps
  // and no real publish date. LIVE news leads; curated is only used to BACKFILL
  // a pillar that came back thin on live content, and every curated item is
  // flagged `seed: true` so the ranking never mistakes its fake timestamp for
  // freshness. If every live source failed, fall back to the full curated set
  // so the app still has something to show.
  let curated = [];
  if (existsSync(FALLBACK_PATH)) {
    try {
      curated = JSON.parse(readFileSync(FALLBACK_PATH, 'utf-8')).map((a) => ({
        ...a,
        seed: true,
      }));
    } catch (err) {
      console.warn(
        `[SwipeFeed] ⚠ Could not parse curated articles: ${err.message}`
      );
    }
  }

  const liveByCategory = {};
  for (const a of results) {
    liveByCategory[a.category] = (liveByCategory[a.category] || 0) + 1;
  }
  const MIN_LIVE_PER_PILLAR = 6;
  const backfill =
    results.length === 0
      ? curated
      : curated.filter(
          (a) => (liveByCategory[a.category] || 0) < MIN_LIVE_PER_PILLAR
        );

  // Live first, curated backfill last.
  const combined = [...results, ...backfill];

  if (combined.length === 0) {
    // Nothing live and no curated file — write empty array so the build works.
    writeFileSync(OUTPUT_PATH, '[]', 'utf-8');
    console.warn(
      '[SwipeFeed] ⚠ No live or curated articles available — wrote empty array'
    );
    return;
  }

  // Deduplicate by sourceUrl, falling back to id when a sourceUrl is missing.
  const seen = new Set();
  const unique = combined.filter((a) => {
    const key = a.sourceUrl || a.id;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Upgrade thin summaries into real 3-bullet "key takeaways" (no-op without
  // an ANTHROPIC_API_KEY — see scripts/summarize.js).
  await summarizeArticles(unique);

  // Write output
  writeFileSync(OUTPUT_PATH, JSON.stringify(unique, null, 2), 'utf-8');
  const pillars = [...new Set(unique.map((a) => a.category))];
  console.log(
    `[SwipeFeed] ✅ Wrote ${unique.length} articles (${results.length} live + ${backfill.length} curated backfill) across ${pillars.length} pillars → ${path.relative(PROJECT_ROOT, OUTPUT_PATH)}`
  );
}

main().catch((err) => {
  console.error(`[SwipeFeed] Fatal error: ${err.message}`);

  // Last-resort fallback
  const outputDir = path.dirname(OUTPUT_PATH);
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  if (existsSync(FALLBACK_PATH)) {
    const fallback = readFileSync(FALLBACK_PATH, 'utf-8');
    writeFileSync(OUTPUT_PATH, fallback, 'utf-8');
    console.log('[SwipeFeed] ✅ Used fallback articles after fatal error');
  } else {
    writeFileSync(OUTPUT_PATH, '[]', 'utf-8');
  }
  process.exit(1);
});
