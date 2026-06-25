import { useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';
import { Bookmark, X, Clock, Zap, ExternalLink } from 'lucide-react';
import CategoryTag from './CategoryTag';

const SWIPE_THRESHOLD = 100;
const VELOCITY_THRESHOLD = 500;
const EXIT_X = typeof window !== 'undefined' ? window.innerWidth * 1.5 : 500;

export default function SwipeCard({ article, onSwipe, style, isTop, onExpanded }) {
  const [expanded, setExpanded] = useState(false);
  const [exitDirection, setExitDirection] = useState(0);

  const x = useMotionValue(0);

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

  const handleTap = () => {
    if (!expanded) {
      setExpanded(true);
      if (onExpanded) onExpanded(true);
    }
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setExpanded(false);
    if (onExpanded) onExpanded(false);
  };

  // ── Expanded View ──
  if (expanded) {
    return (
      <motion.div
        layout
        className="fixed inset-0 z-50 bg-black overflow-y-auto"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="fixed top-4 right-4 z-[60] w-10 h-10 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 flex items-center justify-center text-white cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Hero Image or Gradient */}
        {article.image ? (
          <div className="relative h-64 w-full overflow-hidden">
            <img
              src={article.image}
              alt={article.headline}
              className="w-full h-full object-cover"
              draggable="false"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </div>
        ) : (
          <div className="relative h-64 w-full bg-gradient-to-br from-zinc-900 via-slate-800 to-zinc-950 flex items-end">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        )}

        {/* Content */}
        <div className="relative px-5 pb-12 -mt-8">
          {/* Category */}
          <div className="mb-4">
            <CategoryTag category={article.category} />
          </div>

          {/* Source + Timestamp */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 text-white font-bold text-xs">
                {article.source.charAt(0)}
              </div>
              <span className="text-sm font-semibold text-white/80">
                {article.source}
              </span>
            </div>
            <span className="text-xs text-white/40">•</span>
            <span className="text-xs text-white/40">{article.timestamp}</span>
          </div>

          {/* Headline */}
          <h1 className="text-2xl font-extrabold text-white leading-tight tracking-tight mb-5">
            {article.headline}
          </h1>

          {/* Divider */}
          <div className="h-px bg-zinc-800 mb-5" />

          {/* Key Takeaways */}
          {article.summary && article.summary.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-amber-400" />
                <h3 className="text-sm font-bold text-white/90 uppercase tracking-wider">
                  Key Takeaways
                </h3>
              </div>
              <div className="space-y-3">
                {article.summary.map((point, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-400">
                      {i + 1}
                    </span>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-0.5">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Source Link */}
          {article.sourceUrl && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-blue-400 text-sm font-semibold hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink size={14} />
              Read Original Article
            </a>
          )}
        </div>
      </motion.div>
    );
  }

  // ── Collapsed View (Swipeable Card) ──
  return (
    <motion.div
      className="absolute inset-0 rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none"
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
      {/* Image or Typography Fallback */}
      {article.image ? (
        <img
          src={article.image}
          alt={article.category}
          className="absolute inset-0 w-full h-full object-cover"
          draggable="false"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-slate-800 to-zinc-950 flex items-center justify-center p-8">
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 text-white font-bold text-xs">
                {article.source.charAt(0)}
              </div>
              <span className="text-sm font-bold text-white/70">
                {article.source}
              </span>
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center leading-tight tracking-tight">
            {article.headline}
          </h2>
        </div>
      )}

      {/* Dark gradient overlay — bottom half (only when image exists) */}
      {article.image && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" style={{ top: '45%' }} />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent" />
        </>
      )}

      {/* Tap overlay — plain div, NOT Framer Motion, for iOS Safari compatibility */}
      {isTop && (
        <div
          onClick={handleTap}
          style={{ position: 'absolute', inset: 0, zIndex: 20 }}
        />
      )}

      {/* Swipe Overlays */}
      {isTop && (
        <>
          <motion.div
            className="swipe-overlay swipe-overlay-save rounded-3xl z-30"
            style={{ opacity: saveOpacity }}
          >
            <div className="flex items-center gap-2 text-green-400 font-extrabold text-2xl tracking-wider -rotate-12 border-3 border-green-400 rounded-xl px-4 py-2 bg-black/70 backdrop-blur-md shadow-xl">
              <Bookmark size={28} />
              SAVE
            </div>
          </motion.div>

          <motion.div
            className="swipe-overlay swipe-overlay-nope rounded-3xl z-30"
            style={{ opacity: nopeOpacity }}
          >
            <div className="flex items-center gap-2 text-red-400 font-extrabold text-2xl tracking-wider rotate-12 border-3 border-red-400 rounded-xl px-4 py-2 bg-black/70 backdrop-blur-md shadow-xl">
              <X size={28} />
              NOPE
            </div>
          </motion.div>
        </>
      )}

      {/* Top: Category tag (only when image exists — no-image layout handles its own) */}
      {article.image && (
        <div className="absolute top-4 left-4 z-10">
          <CategoryTag category={article.category} />
        </div>
      )}

      {/* Bottom: Source + Headline overlay (only when image exists) */}
      {article.image && (
        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 pb-6 flex flex-col gap-3">
          {/* Publisher source row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10 text-white font-bold text-xs">
                {article.source.charAt(0)}
              </div>
              <span className="text-sm font-bold text-white/90 tracking-wide">
                {article.source}
              </span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md text-[10px] text-white/70 font-medium">
              <Clock size={10} />
              <span>{article.readTimeMinutes || 3}m</span>
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-[22px] sm:text-2xl font-extrabold text-white leading-snug tracking-tight drop-shadow-lg">
            {article.headline}
          </h2>

          {/* Timestamp */}
          <span className="text-xs text-white/50 font-medium">{article.timestamp}</span>
        </div>
      )}
    </motion.div>
  );
}
