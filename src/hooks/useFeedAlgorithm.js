import { useMemo } from 'react';

export default function useFeedAlgorithm(articles, userProfile, swipedIds = []) {
  return useMemo(() => {
    if (!articles || !Array.isArray(articles)) {
      return { forYouFeed: [], discoverFeed: [] };
    }

    // Filter out already swiped articles
    const activeArticles = articles.filter(article => !swipedIds.includes(article.id));

    // Fallback if no user profile is set yet (show default lists)
    if (!userProfile || !userProfile.domains || userProfile.domains.length === 0) {
      return {
        forYouFeed: activeArticles,
        discoverFeed: activeArticles.filter(a => a.trending)
      };
    }

    const { goals = [], domains = [] } = userProfile;

    // ── FOR YOU FEED ALGORITHM ──
    const forYouFeed = activeArticles
      .filter(article => {
        // Must match at least one selected domain
        return domains.includes(article.category);
      })
      .map(article => {
        // Calculate relevance score
        let score = 0;
        
        // Count overlapping goals
        if (article.relevanceGoals && Array.isArray(article.relevanceGoals)) {
          const overlapCount = article.relevanceGoals.filter(goal => goals.includes(goal)).length;
          score += overlapCount * 10;
        }

        // Slight boost for trending articles
        if (article.trending) {
          score += 2;
        }

        return { ...article, relevanceScore: score };
      })
      .sort((a, b) => b.relevanceScore - a.relevanceScore);

    // ── DISCOVER FEED ALGORITHM ──
    // Articles from domains NOT selected, OR least matched
    const discoverFeed = activeArticles
      .filter(article => {
        // Outside the bubble = category not in selected domains
        return !domains.includes(article.category);
      })
      .map(article => {
        // Assign dynamic discover reason if not already present
        let reason = article.discoverReason || "Outside your bubble";
        
        if (article.trending) {
          reason = "Trending globally";
        } else if (article.relevanceGoals && article.relevanceGoals.some(g => goals.includes(g))) {
          reason = "Broaden your perspective";
        }

        return { ...article, discoverReason: reason };
      })
      // Rotate through different domains to ensure variety (shuffle/rotate)
      .sort((a, b) => {
        // Prioritize trending first, then mix
        if (a.trending && !b.trending) return -1;
        if (!a.trending && b.trending) return 1;
        // Group by category to help distribute, or just sort alphabetically
        return a.category.localeCompare(b.category);
      });

    return {
      forYouFeed,
      discoverFeed
    };
  }, [articles, userProfile, swipedIds]);
}
