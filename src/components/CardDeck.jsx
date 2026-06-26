import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Zap } from 'lucide-react';
import SwipeCard from './SwipeCard';

const VISIBLE_CARDS = 3;

export default function CardDeck({ articles, onSave, onDismiss, onReset, activeFeed, onCardExpandChange, onRead }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCardId, setExpandedCardId] = useState(null);

  useEffect(() => {
    setCurrentIndex(0);
    setExpandedCardId(null);
  }, [articles]);

  // Notify parent when expansion state changes
  useEffect(() => {
    if (onCardExpandChange) {
      onCardExpandChange(expandedCardId !== null);
    }
  }, [expandedCardId, onCardExpandChange]);

  const visibleArticles = articles.slice(currentIndex, currentIndex + VISIBLE_CARDS);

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
    setExpandedCardId(null);
    onReset();
  };

  // Empty state
  if (currentIndex >= articles.length) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <Zap size={36} className="text-blue-500" />
          </div>
          <h2 className="text-xl font-bold text-zinc-200">
            You're all caught up!
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-[260px]">
            You've swiped through all stories in {activeFeed === 'discover' ? 'Discover' : 'For You'}.
          </p>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="mt-2 flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 font-semibold text-sm cursor-pointer"
          >
            <RefreshCw size={16} />
            Refresh Feed
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center relative px-4 w-full min-h-0">
      {/* Card Stack — fills all available space */}
      <div className="relative w-full max-w-md flex-1 my-2">
        <AnimatePresence mode="popLayout">
          {visibleArticles
            .map((article, i) => {
              const isTop = i === 0;
              const scale = 1 - i * 0.04;
              const translateY = i * 10;

              return (
                <SwipeCard
                  key={article.id}
                  article={article}
                  isTop={isTop}
                  onSwipe={handleSwipe}
                  onExpanded={(isExpanded) => {
                    setExpandedCardId(isExpanded ? article.id : null);
                    if (isExpanded && onRead) onRead(article);
                  }}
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
    </div>
  );
}
