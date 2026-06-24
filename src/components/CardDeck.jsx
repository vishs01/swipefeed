import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Zap } from 'lucide-react';
import SwipeCard from './SwipeCard';

const VISIBLE_CARDS = 3;

export default function CardDeck({ articles, onSave, onDismiss, onReset, activeFeed, onExpandCard }) {
  // We keep a local index to track swiped articles within the current active feed view.
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset current index when articles list changes (e.g., feed toggle)
  useEffect(() => {
    setCurrentIndex(0);
  }, [articles]);

  const visibleArticles = articles.slice(currentIndex, currentIndex + VISIBLE_CARDS);
  const remainingCount = articles.length - currentIndex;

  const handleSwipe = useCallback(
    (direction) => {
      const article = articles[currentIndex];
      if (!article) return;

      if (direction === 'right') {
        onSave(article);
      } else {
        onDismiss(article);
      }
      setCurrentIndex((prev) => prev + 1);
    },
    [articles, currentIndex, onSave, onDismiss]
  );

  const handleReset = () => {
    setCurrentIndex(0);
    onReset();
  };

  // Caught up / Empty state
  if (currentIndex >= articles.length) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center px-8 text-center min-h-[300px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center animate-pulse-glow">
            <Zap size={36} className="text-accent" />
          </div>
          <h2 className="text-xl font-bold text-zinc-200">
            You're all caught up!
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-[260px]">
            You've swiped through the latest stories in the {activeFeed === 'discover' ? 'Discover' : 'For You'} feed.
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleReset}
            className="mt-2 flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent/10 border border-accent/30 text-accent font-semibold text-sm hover:bg-accent/20 transition-colors cursor-pointer"
          >
            <RefreshCw size={16} />
            Refresh Feed
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative px-4 w-full min-h-0">
      {/* Progress indicator */}
      <div className="w-full max-w-md mx-auto mb-4 px-1">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            {currentIndex + 1} of {articles.length}
          </span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            {remainingCount - 1} remaining
          </span>
        </div>
        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-glow rounded-full"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentIndex + 1) / articles.length) * 100}%`,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>
      </div>

      {/* Card Stack Container */}
      <div className="relative w-full max-w-md flex-1 min-h-[360px] max-h-[500px]">
        <AnimatePresence mode="popLayout">
          {visibleArticles
            .map((article, i) => {
              const isTop = i === 0;
              const scale = 1 - i * 0.04;
              const translateY = i * 12;

              return (
                <SwipeCard
                  key={article.id}
                  article={article}
                  isTop={isTop}
                  onSwipe={handleSwipe}
                  activeFeed={activeFeed}
                  onExpand={onExpandCard}
                  style={{
                    scale,
                    y: translateY,
                    zIndex: VISIBLE_CARDS - i,
                  }}
                />
              );
            })
            .reverse()}
        </AnimatePresence>
      </div>

      {/* Swipe hints */}
      <div className="w-full max-w-md flex justify-between px-6 pt-4 text-[10px] text-zinc-600 font-bold uppercase tracking-widest pointer-events-none">
        <span>← Swipe Left to Skip</span>
        <span>Swipe Right to Save →</span>
      </div>
    </div>
  );
}
