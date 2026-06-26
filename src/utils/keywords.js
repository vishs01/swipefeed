// Lightweight on-device keyword extraction for the personalization model.
// Tokenizes an article's headline + summary, drops stopwords/boilerplate, and
// returns the most frequent meaningful terms. Used both when logging an
// interaction (save/read/skip) and when scoring candidate articles, so the feed
// can learn the *topics* a reader gravitates to — not just the broad category.

const STOPWORDS = new Set(
  `a an the and or but to of in on for with at by from as is are was were be been being
   will would can could should may might must do does did has have had having this that
   these those it its their there here what which who whom whose how why when where while
   all any both each few more most other some such no nor not only own same so than too very
   just about over under into out up down off above below new news said says say report reports
   according after before during because if then else your you we our they them us he she his her
   him i me my mine also amid amid get gets got make makes made take takes use used using one two
   three four five six seven eight nine ten first amid via per vs`
    .split(/\s+/)
    .filter(Boolean)
);

export function extractKeywords(article, limit = 12) {
  const text = `${article.headline || ''} ${(article.summary || []).join(' ')}`.toLowerCase();
  const tokens = text.match(/[a-z][a-z0-9'&+-]{2,}/g) || [];
  const freq = {};
  for (const raw of tokens) {
    const w = raw.replace(/^['-]+|['-]+$/g, '');
    if (w.length < 3 || STOPWORDS.has(w)) continue;
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([t]) => t);
}
