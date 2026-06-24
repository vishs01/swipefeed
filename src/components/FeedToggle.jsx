import { motion } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

export default function FeedToggle({ activeFeed, onChange }) {
  return (
    <div className="flex justify-center w-full my-4 relative z-40">
      <div className="flex bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 p-1 rounded-2xl relative shadow-inner">
        {/* Underline Selector */}
        <div className="absolute inset-y-1 left-1 w-[calc(50%-4px)] flex">
          <motion.div
            layoutId="feedToggleUnderline"
            className="w-full h-full bg-zinc-800 border border-zinc-700/50 rounded-xl"
            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
            animate={{
              x: activeFeed === 'discover' ? '100%' : '0%',
              marginLeft: activeFeed === 'discover' ? '8px' : '0px'
            }}
          />
        </div>

        {/* For You Button */}
        <button
          onClick={() => onChange('foryou')}
          className={`relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
            activeFeed === 'foryou' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Sparkles size={13} className={activeFeed === 'foryou' ? 'text-accent' : 'text-zinc-500'} />
          For You
        </button>

        {/* Discover Button */}
        <button
          onClick={() => onChange('discover')}
          className={`relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
            activeFeed === 'discover' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Compass size={13} className={activeFeed === 'discover' ? 'text-accent' : 'text-zinc-500'} />
          Discover
        </button>
      </div>
    </div>
  );
}
