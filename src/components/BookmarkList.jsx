import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ChevronDown, ChevronUp, BookmarkX, Zap, Clock, Sparkles } from 'lucide-react';
import CategoryTag from './CategoryTag';

export default function BookmarkList({ bookmarks, onRemove }) {
  const [expandedId, setExpandedId] = useState(null);

  if (bookmarks.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center min-h-[300px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <BookmarkX size={36} className="text-zinc-650" />
          </div>
          <h2 className="text-xl font-bold text-zinc-300">No saved articles</h2>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-[240px]">
            Swipe right on articles in the Feed to save them here for offline reading.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pt-2 pb-6">
      <div className="max-w-md mx-auto space-y-3">
        <div className="flex items-center justify-between px-1 pb-1">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            Saved Articles (Offline Available)
          </span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            {bookmarks.length} total
          </span>
        </div>

        <AnimatePresence mode="popLayout">
          {bookmarks.map((article, index) => {
            const isExpanded = expandedId === article.id;

            return (
              <motion.div
                key={article.id}
                layout
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                  delay: index * 0.04,
                }}
                className="card-glass rounded-2xl overflow-hidden border border-zinc-850"
              >
                <button
                  onClick={() =>
                    setExpandedId(isExpanded ? null : article.id)
                  }
                  className="w-full text-left p-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-start gap-4">
                    {/* Tiny thumbnail for collapsed view */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-zinc-800 bg-zinc-900">
                      <img 
                        src={article.image || '/hero_ai.png'} 
                        alt="" 
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Headline and Metadata */}
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <CategoryTag category={article.category} />
                        <span className="text-[10px] text-zinc-500">
                          {article.timestamp}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-zinc-200 leading-snug line-clamp-2">
                        {article.headline}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5 text-[10px] text-zinc-500">
                        <span className="flex items-center gap-1 font-semibold">
                          <Zap size={10} className="text-accent" />
                          {article.source}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock size={10} />
                          {article.readTimeMinutes || 3}m
                        </span>
                      </div>
                    </div>
                    
                    <div className="pt-5 shrink-0">
                      {isExpanded ? (
                        <ChevronUp size={16} className="text-zinc-500" />
                      ) : (
                        <ChevronDown size={16} className="text-zinc-500" />
                      )}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 border-t border-zinc-900 space-y-4">
                        {/* Full Hero Image inside Expanded card */}
                        <div className="h-32 rounded-xl overflow-hidden relative border border-zinc-850">
                          <img 
                            src={article.image || '/hero_ai.png'} 
                            alt="" 
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/20 to-transparent" />
                        </div>

                        {/* Bullet Summary */}
                        <div className="space-y-3">
                          <p className="text-[10px] font-bold text-accent uppercase tracking-widest">
                            Key Takeaways
                          </p>
                          <ul className="space-y-2.5">
                            {article.summary.map((point, i) => (
                              <li
                                key={i}
                                className="flex gap-2.5 text-xs text-zinc-300 leading-relaxed"
                              >
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 text-accent text-[10px] font-bold flex items-center justify-center mt-0.5">
                                  {i + 1}
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Actions Row */}
                        <div className="flex items-center justify-between pt-2 border-t border-zinc-900">
                          <span className="text-[10px] text-zinc-500 font-medium">
                            Saved Offline
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemove(article.id);
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-bold uppercase tracking-wider hover:bg-red-500/20 transition-colors cursor-pointer"
                          >
                            <Trash2 size={12} />
                            Remove
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
