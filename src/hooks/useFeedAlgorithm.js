import { useMemo } from 'react';
import { extractKeywords } from '../utils/keywords';

// Maps onboarding toggle chips to article categories
const SCOPE_TO_CATEGORY = {
  'AI Engineering': 'Deep Tech & AI',
  'Cyber Threat Intel': 'Defense & Cyber Intel',
  'Sovereign Defense Strategy': 'Defense & Cyber Intel',
  'APAC Security Frameworks': 'Defense & Cyber Intel',
  'Lifestyle & Wellness': 'Lifestyle & Wellness',
};

const REGION_TO_CATEGORY = {
  'London Metro Insights': 'London & UK',
  'India National News': 'India & Tamil Nadu',
  'Tamil Nadu Regional Feeds': 'India & Tamil Nadu',
};

// Recency boost half-life: a story this many hours old scores ~half the
// freshness weight of a brand-new one (exponential decay).
const FRESHNESS_HALFLIFE_HOURS = 36;

// How fast a past interaction's influence fades (days). Recent behaviour shapes
// the feed more than what you tapped weeks ago.
const BEHAVIOUR_HALFLIFE_DAYS = 21;

// How much each interaction type signals interest.
const ACTION_WEIGHT = { save: 1.0, read: 0.6, skip: -0.4 };

/** Approximate article age in hours from publishedAt, or the relative string. */
function ageHours(article) {
  // Seed/demo articles carry fake "Nh ago" timestamps — never treat them as
  // fresh, so genuine live news always outranks backfill content.
  if (article.seed) return 24 * 14;
  if (article.publishedAt) {
    const t = new Date(article.publishedAt).getTime();
    if (!Number.isNaN(t)) return Math.max(0, (Date.now() - t) / 3600000);
  }
  const ts = article.timestamp || '';
  if (/just now/i.test(ts)) return 0.1;
  const m = ts.match(/(\d+)\s*(m|h|d)/i);
  if (m) {
    const n = parseInt(m[1], 10);
    const unit = m[2].toLowerCase();
    if (unit === 'm') return n / 60;
    if (unit === 'h') return n;
    if (unit === 'd') return n * 24;
  }
  return 24; // unknown date → treat as ~1 day old
}

function freshnessScore(article) {
  return Math.exp(-ageHours(article) / FRESHNESS_HALFLIFE_HOURS); // 0..1
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Light diversity / anti-flooding pass: reorder so the same source never sits in
// two consecutive cards when an alternative exists, preserving the score order
// otherwise. Stops one publisher (e.g. The Guardian) from dominating a streak.
function diversifyBySource(list) {
  const pending = [...list];
  const result = [];
  while (pending.length) {
    let idx = 0;
    if (result.length) {
      const lastSource = result[result.length - 1].source;
      const alt = pending.findIndex((a) => a.source !== lastSource);
      if (alt !== -1) idx = alt;
    }
    result.push(pending.splice(idx, 1)[0]);
  }
  return result;
}

/**
 * Build a personal interest model from past behaviour. Saves are the strongest
 * positive signal, reads (card expands) a softer one, skips a negative one —
 * each decayed by how long ago it happened — accumulated per category, per
 * source, and per keyword/topic so the feed learns what you actually engage with.
 */
function buildInterest(signals) {
  const now = Date.now();
  const category = {};
  const source = {};
  const keyword = {};

  for (const s of signals) {
    const base = ACTION_WEIGHT[s.action];
    if (base === undefined) continue;
    const ageDays = s.ts ? Math.max(0, (now - s.ts) / 86400000) : 7;
    const w = base * Math.exp(-ageDays / BEHAVIOUR_HALFLIFE_DAYS);
    if (s.category) category[s.category] = (category[s.category] || 0) + w;
    if (s.source) source[s.source] = (source[s.source] || 0) + w;
    for (const k of s.kw || []) keyword[k] = (keyword[k] || 0) + w;
  }
  return { category, source, keyword };
}

export default function useFeedAlgorithm(articles, userProfile, swipedHistory = [], readHistory = []) {
  return useMemo(() => {
    if (!articles || !Array.isArray(articles)) {
      return { forYouFeed: [], discoverFeed: [] };
    }

    // Only save/skip "consume" a card and remove it from the feed; reads don't.
    const swipedIds = new Set(
      swipedHistory.filter((h) => h.action === 'save' || h.action === 'skip').map((h) => h.id)
    );

    // Personalization model from all behaviour (saves + reads + skips).
    const interest = buildInterest([...swipedHistory, ...readHistory]);

    const keywordAffinity = (article) => {
      let s = 0;
      for (const k of extractKeywords(article)) s += interest.keyword[k] || 0;
      return s;
    };

    const scoreOf = (article) => {
      let score = 0;
      if (article.trending) score += 4; // editorial signal
      score += Math.min(3, article.relevanceGoals?.length || 0);
      score += 6 * freshnessScore(article); // recency (exponential decay)
      // Learned taste — category, source, and (most importantly) topic match.
      score += clamp((interest.category[article.category] || 0) * 1.2, -4, 5);
      score += clamp((interest.source[article.source] || 0) * 0.5, -2, 2);
      score += clamp(keywordAffinity(article) * 1.0, -5, 9);
      return score;
    };

    // Filter out already-swiped articles
    const activeArticles = articles.filter((a) => !swipedIds.has(a.id));

    const rankAndScore = (list, extra = (a) => a) =>
      diversifyBySource(
        list
          .map((a) => extra({ ...a, relevanceScore: scoreOf(a) }))
          .sort((a, b) => b.relevanceScore - a.relevanceScore)
      );

    // Fallback if no user profile is set yet — everything ranked, trending in discover.
    if (!userProfile) {
      return {
        forYouFeed: rankAndScore(activeArticles),
        discoverFeed: rankAndScore(activeArticles.filter((a) => a.trending)),
      };
    }

    const { scopes = [], regions = [], feedVolume = 40 } = userProfile;

    // Build the set of in-scope categories from selected scopes + regions.
    const selectedCategories = new Set();
    scopes.forEach((s) => {
      if (SCOPE_TO_CATEGORY[s]) selectedCategories.add(SCOPE_TO_CATEGORY[s]);
    });
    regions.forEach((r) => {
      if (REGION_TO_CATEGORY[r]) selectedCategories.add(REGION_TO_CATEGORY[r]);
    });

    const hasSelection = selectedCategories.size > 0;

    // ── FOR YOU ── in-scope (or everything if nothing selected), ranked + capped
    const forYouSource = hasSelection
      ? activeArticles.filter((a) => selectedCategories.has(a.category))
      : activeArticles;

    const forYouFeed = diversifyBySource(
      forYouSource
        .map((a) => ({ ...a, relevanceScore: scoreOf(a) }))
        .sort((a, b) => b.relevanceScore - a.relevanceScore)
        .slice(0, feedVolume)
    );

    // ── DISCOVER ── out-of-scope categories (or everything if nothing selected)
    const discoverSource = hasSelection
      ? activeArticles.filter((a) => !selectedCategories.has(a.category))
      : activeArticles;

    const discoverFeed = rankAndScore(discoverSource, (a) => ({
      ...a,
      discoverReason: a.trending ? 'Trending globally' : a.discoverReason || 'Outside your bubble',
    }));

    return { forYouFeed, discoverFeed };
  }, [articles, userProfile, swipedHistory, readHistory]);
}
