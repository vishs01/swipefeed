import { motion } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

export default function FeedToggle({ activeFeed, onChange }) {
  return (
    <div className="flex justify-center w-full max-w-md mx-auto relative z-40">
      <div className="flex w-full bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 p-0.5 rounded-xl relative">
        {/* Animated background pill */}
        <motion.div
          className="absolute inset-y-0.5 w-[calc(50%-2px)] bg-zinc-800 border border-zinc-700/50 rounded-lg"
          animate={{
            x: activeFeed === 'discover' ? 'calc(100% + 2px)' : '2px',
          }}
          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
        />

        <button
          onClick={() => onChange('foryou')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors cursor-pointer ${
            activeFeed === 'foryou' ? 'text-white' : 'text-zinc-500'
          }`}
        >
          <Sparkles size={12} className={activeFeed === 'foryou' ? 'text-blue-400' : 'text-zinc-500'} />
          For You
        </button>

        <button
          onClick={() => onChange('discover')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-colors cursor-pointer ${
            activeFeed === 'discover' ? 'text-white' : 'text-zinc-500'
          }`}
        >
          <Compass size={12} className={activeFeed === 'discover' ? 'text-blue-400' : 'text-zinc-500'} />
          Discover
        </button>
      </div>
    </div>
  );
}
