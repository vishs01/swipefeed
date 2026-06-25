import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import { Bookmark, X, Zap, Clock, Sparkles, Compass, ChevronDown } from 'lucide-react';
import CategoryTag from './CategoryTag';

const SWIPE_THRESHOLD = 100;
const VELOCITY_THRESHOLD = 500;
const EXIT_X = typeof window !== 'undefined' ? window.innerWidth * 1.5 : 500;

export default function ArticleViewModal({ article, onClose, onSwipe, activeFeed }) {
  const [exitDirection, setExitDirection] = useState(0);
  const x = useMotionValue(0);
  const scrollRef = useRef(null);

  const rotate = useTransform(x, [-200, 0, 200], [-8, 0, 8]);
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
      setTimeout(() => onClose(), 200);
    }
  };

  const renderBadge = () => {
    if (activeFeed === 'discover') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/25">
          <Compass size={13} />
          {article.discoverReason || 'Discover'}
        </span>
      );
    } else {
      const goalMatches = article.relevanceGoals || [];
      const matchLabel = goalMatches.length > 0
        ? goalMatches[0].charAt(0).toUpperCase() + goalMatches[0].slice(1)
        : 'Aligned';

      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-500/15 text-blue-400 border border-blue-500/25">
          <Sparkles size={13} />
          {matchLabel} · Match
        </span>
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl"
    >
      <motion.div
        className="w-full h-full flex flex-col overflow-hidden relative select-none"
        style={{ x, rotate }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.9}
        dragSnapToOrigin
        onDragEnd={handleDragEnd}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={
          exitDirection !== 0
            ? {
                x: exitDirection * EXIT_X,
                opacity: 0,
                rotate: exitDirection * 20,
                transition: { type: 'spring', stiffness: 200, damping: 30 },
              }
            : { y: '100%', transition: { duration: 0.25, ease: 'easeIn' } }
        }
        transition={{ type: 'spring', stiffness: 400, damping: 40 }}
      >
        {/* Swipe Overlays */}
        <motion.div
          className="swipe-overlay swipe-overlay-save z-30"
          style={{ opacity: saveOpacity }}
        >
          <div className="flex items-center gap-2 text-green-400 font-extrabold text-3xl tracking-wider -rotate-12 border-4 border-green-400 rounded-2xl px-6 py-3 bg-black/80 backdrop-blur-md shadow-2xl">
            <Bookmark size={36} />
            SAVED
          </div>
        </motion.div>

        <motion.div
          className="swipe-overlay swipe-overlay-nope z-30"
          style={{ opacity: nopeOpacity }}
        >
          <div className="flex items-center gap-2 text-red-400 font-extrabold text-3xl tracking-wider rotate-12 border-4 border-red-400 rounded-2xl px-6 py-3 bg-black/80 backdrop-blur-md shadow-2xl">
            <X size={36} />
            NOPE
          </div>
        </motion.div>

        {/* Close button — floats top right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 w-9 h-9 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors cursor-pointer safe-top"
          style={{ marginTop: 'env(safe-area-inset-top, 0px)' }}
        >
          <ChevronDown size={20} />
        </button>

        {/* Scrollable content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-y-contain">
          {/* Hero Image */}
          <div className="relative w-full h-72 shrink-0">
            <img
              src={article.image || '/hero_ai.png'}
              alt={article.category}
              className="w-full h-full object-cover"
              draggable="false"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            {/* Category on image */}
            <div className="absolute top-4 left-4 z-10 safe-top">
              <CategoryTag category={article.category} />
            </div>
            {/* Read time on image */}
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-xs text-white/80 font-medium">
              <Clock size={12} />
              <span>{article.readTimeMinutes || 3}m read</span>
            </div>
          </div>

          {/* Article Body */}
          <div className="px-5 py-5 space-y-5 bg-zinc-950">
            {/* Publisher Source */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400 font-bold text-sm">
                {article.source.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-white tracking-wide">
                  {article.source}
                </span>
                <span className="text-xs text-zinc-500">{article.timestamp}</span>
              </div>
            </div>

            {/* Relevance Badge */}
            <div>{renderBadge()}</div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight">
              {article.headline}
            </h1>

            {/* Divider */}
            <div className="h-px bg-zinc-800" />

            {/* Key Takeaways */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Zap size={14} />
                  Key Takeaways
                </h3>
                <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                  +30 XP
                </span>
              </div>

              <ul className="space-y-3">
                {article.summary.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-[15px] text-zinc-300 leading-relaxed"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/15 text-blue-400 text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom spacer for safe area */}
            <div className="h-20" />
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="absolute bottom-0 inset-x-0 z-20 safe-bottom">
          <div className="bg-gradient-to-t from-black via-black/90 to-transparent pt-8 pb-4 px-6">
            <div className="flex items-center justify-between text-[11px] text-zinc-500 font-bold uppercase tracking-wider">
              <span>← Skip</span>
              <div className="h-1 w-12 rounded-full bg-zinc-700" />
              <span className="text-blue-400">Save →</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
