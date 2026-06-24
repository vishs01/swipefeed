import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Award, ArrowRight } from 'lucide-react';

// Simple helper to generate random particle positions
const generateParticles = (count = 40) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // percentage from left
    y: -10 - Math.random() * 20, // offset top
    size: 6 + Math.random() * 12,
    color: ['#f59e0b', '#3b82f6', '#10b981', '#a855f7', '#ec4899', '#84cc16'][Math.floor(Math.random() * 6)],
    delay: Math.random() * 0.5,
    duration: 1.5 + Math.random() * 2,
    rotate: Math.random() * 360,
  }));
};

export default function GoalCelebration({ streak, onClose }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(generateParticles(50));
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-950/98 backdrop-blur-md px-6 text-center select-none safe-top safe-bottom">
      {/* Falling Confetti Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: `${p.y}vh`, x: `${p.x}vw`, rotate: p.rotate, opacity: 1 }}
            animate={{
              y: '110vh',
              x: `${p.x + (Math.random() * 20 - 10)}vw`,
              rotate: p.rotate + 360,
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'easeOut',
            }}
            style={{
              position: 'absolute',
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            }}
          />
        ))}
      </div>

      {/* Celebration Content */}
      <div className="w-full max-w-sm space-y-8 relative z-10 flex flex-col items-center">
        {/* Glow behind the icon */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-44 h-44 rounded-full bg-amber-500/20 blur-3xl animate-pulse" />
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: [0, 1.2, 1], rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
            className="w-28 h-28 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-2xl shadow-amber-500/30 border border-amber-400/20 relative z-10"
          >
            <Flame size={56} fill="currentColor" className="animate-bounce" />
          </motion.div>
          
          {/* Sparkle badge floating */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: 'spring' }}
            className="absolute -top-1 -right-1 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full flex items-center gap-1 shadow-lg text-[10px] font-bold text-amber-400 uppercase tracking-wider"
          >
            <Award size={10} />
            Goal Met!
          </motion.div>
        </div>

        {/* Messaging */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-black tracking-tight text-white"
          >
            {streak} Day Streak!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-zinc-400 text-sm max-w-[280px] mx-auto leading-relaxed"
          >
            You hit your daily reading goal and kept your streak alive. Your brain thanks you! 🧠
          </motion.p>
        </div>

        {/* Bonus XP Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="w-full card-glass py-4 px-6 rounded-2xl border border-zinc-800 flex items-center justify-between text-left"
        >
          <div>
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Goal Bonus</h4>
            <p className="text-sm font-semibold text-zinc-200 mt-0.5">Habit builder award</p>
          </div>
          <span className="text-lg font-black text-amber-400 font-mono">+50 XP</span>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-white text-black font-semibold text-sm hover:bg-zinc-200 active:scale-98 shadow-xl shadow-white/5 cursor-pointer"
        >
          Continue Reading
          <ArrowRight size={16} />
        </motion.button>
      </div>
    </div>
  );
}
