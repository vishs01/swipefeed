import { motion } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

export default function FeedToggle({ activeFeed, onChange }) {
  return (
    <div className="flex justify-center w-full max-w-md mx-auto relative z-40">
      <div className="flex w-full bg-zinc-900/70 backdrop-blur-xl p-0.5 rounded-xl relative">
        {/* Sliding selection pill (iOS segmented control) */}
        <motion.div
          className="absolute inset-y-0.5 w-[calc(50%-2px)] bg-zinc-700/70 rounded-[10px] shadow-sm shadow-black/40"
          animate={{ x: activeFeed === 'discover' ? 'calc(100% + 2px)' : '2px' }}
          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
        />

        <button
          onClick={() => onChange('foryou')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer ${
            activeFeed === 'foryou' ? 'text-white' : 'text-zinc-400'
          }`}
        >
          <Sparkles size={13} className={activeFeed === 'foryou' ? 'text-accent' : 'text-zinc-500'} />
          For You
        </button>

        <button
          onClick={() => onChange('discover')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-[10px] text-[13px] font-semibold transition-colors cursor-pointer ${
            activeFeed === 'discover' ? 'text-white' : 'text-zinc-400'
          }`}
        >
          <Compass size={13} className={activeFeed === 'discover' ? 'text-accent' : 'text-zinc-500'} />
          Discover
        </button>
      </div>
    </div>
  );
}
