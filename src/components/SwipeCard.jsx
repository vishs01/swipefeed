import { useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from 'motion/react';
import { Bookmark, X, Zap, Clock, Compass, Sparkles } from 'lucide-react';
import CategoryTag from './CategoryTag';

const SWIPE_THRESHOLD = 100;
const VELOCITY_THRESHOLD = 500;
const EXIT_X = typeof window !== 'undefined' ? window.innerWidth * 1.5 : 500;

export default function SwipeCard({ article, onSwipe, style, isTop, activeFeed, onExpand }) {
  const [expanded, setExpanded] = useState(false);
  const [exitDirection, setExitDirection] = useState(0);

  const x = useMotionValue(0);

  // Derived transforms for swipe visual feedback overlays
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);
  const saveOpacity = useTransform(x, [0, 80, 150], [0, 0.6, 1]);
  const nopeOpacity = useTransform(x, [-150, -80, 0], [1, 0.6, 0]);

  const handleDragEnd = (event, info) => {
    const { offset, velocity } = info;
    const absX = Math.abs(offset.x);
    const absVelocity = Math.abs(velocity.x);

    if (absX > SWIPE_THRESHOLD || absVelocity > VELOCITY_THRESHOLD) {
      const direction = offset.x > 0 ? 1 : -1;
      setExitDirection(direction);
      onSwipe(direction === 1 ? 'right' : 'left');
    }
  };

  const handleTap = (e) => {
    // Only expand if not dragging
    if (Math.abs(x.get()) < 5) {
      const nextExpanded = !expanded;
      setExpanded(nextExpanded);
      if (nextExpanded && onExpand) {
        onExpand(); // Trigger XP reward for expanding summary
      }
    }
  };

  // Auto-collapse card when it's not the top card anymore
  useEffect(() => {
    if (!isTop) {
      setExpanded(false);
    }
  }, [isTop]);

  // Determine feed badge info
  const renderBadge = () => {
    if (activeFeed === 'discover') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Compass size={11} />
          {article.discoverReason || 'Discover'}
        </span>
      );
    } else {
      // For You relevance match
      const goalMatches = article.relevanceGoals || [];
      const matchLabel = goalMatches.length > 0 
        ? goalMatches[0].charAt(0).toUpperCase() + goalMatches[0].slice(1)
        : 'Aligned';
      
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-accent/10 text-accent-glow border border-accent/20">
          <Sparkles size={11} />
          {matchLabel} · Match
        </span>
      );
    }
  };

  return (
    <motion.div
      className="absolute inset-0 card-glass card-shadow rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none flex flex-col h-full"
      style={{
        ...style,
        x: isTop ? x : undefined,
        rotate: isTop ? rotate : undefined,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragSnapToOrigin
      onDragEnd={isTop ? handleDragEnd : undefined}
      onClick={isTop ? handleTap : undefined}
      whileDrag={{ scale: 1.02 }}
      exit={
        exitDirection !== 0
          ? {
              x: exitDirection * EXIT_X,
              opacity: 0,
              rotate: exitDirection * 25,
              transition: { type: 'spring', stiffness: 200, damping: 30 },
            }
          : { opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
      }
    >
      {/* Swipe Overlays */}
      {isTop && (
        <>
          <motion.div
            className="swipe-overlay swipe-overlay-save rounded-3xl"
            style={{ opacity: saveOpacity }}
          >
            <div className="flex items-center gap-2 text-green-400 font-extrabold text-2xl tracking-wider -rotate-12 border-3 border-green-400 rounded-xl px-4 py-2">
              <Bookmark size={28} />
              SAVED
            </div>
          </motion.div>

          <motion.div
            className="swipe-overlay swipe-overlay-nope rounded-3xl"
            style={{ opacity: nopeOpacity }}
          >
            <div className="flex items-center gap-2 text-red-400 font-extrabold text-2xl tracking-wider rotate-12 border-3 border-red-400 rounded-xl px-4 py-2">
              <X size={28} />
              NOPE
            </div>
          </motion.div>
        </>
      )}

      {/* Hero Image Block */}
      <div className="relative h-40 w-full overflow-hidden shrink-0">
        <img 
          src={article.image || '/hero_ai.png'} 
          alt={article.category}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          draggable="false"
        />
        {/* Bottom Fade Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/40 to-transparent" />
        
        {/* Overlaid Badges */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-10">
          <CategoryTag category={article.category} />
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md border border-zinc-800/40 text-[10px] text-zinc-300 font-medium">
            <Clock size={10} />
            <span>{article.readTimeMinutes || 3}m read</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="px-6 pb-6 pt-2 flex-1 flex flex-col min-h-0 overflow-hidden justify-between">
        <div className="space-y-3 min-h-0 overflow-y-auto custom-scrollbar flex-1 pb-2">
          {/* Algorithm Badge + Timestamp */}
          <div className="flex items-center justify-between text-[11px] text-zinc-500 font-medium pt-1">
            {renderBadge()}
            <span>{article.timestamp}</span>
          </div>

          {/* Headline */}
          <h2 className="text-[19px] font-extrabold text-white leading-snug tracking-tight">
            {article.headline}
          </h2>

          {/* Source */}
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Zap size={12} className="text-accent" />
            <span className="font-semibold">{article.source}</span>
          </div>

          {/* Expanded Summary */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                className="overflow-hidden"
              >
                <div className="border-t border-zinc-850 pt-3 mt-1 space-y-3">
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest">
                    Key Takeaways (+30 XP)
                  </p>
                  <ul className="space-y-2.5">
                    {article.summary.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex gap-2.5 text-xs text-zinc-300 leading-relaxed"
                      >
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Hint */}
        <div className="pt-2 border-t border-zinc-900 shrink-0">
          {!expanded ? (
            <p className="text-center text-[10px] text-zinc-600 font-semibold tracking-wide">
              Tap Card to Summarize · Swipe to Continue
            </p>
          ) : (
            <p className="text-center text-[10px] text-zinc-600 font-semibold tracking-wide animate-pulse">
              Swipe Right to Save (Offline) · Left to Skip
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
