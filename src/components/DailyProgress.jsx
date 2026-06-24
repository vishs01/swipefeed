import { motion } from 'motion/react';
import { Flame, Award, Clock } from 'lucide-react';

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export default function DailyProgress({
  streak,
  xp,
  dailySecondsRead,
  dailyGoalSeconds,
  goalReachedToday
}) {
  const progressRatio = Math.min(dailySecondsRead / dailyGoalSeconds, 1);
  const percentage = Math.round(progressRatio * 100);

  // SVG Circular progress configurations
  const radius = 22;
  const strokeWidth = 3.5;
  const circumference = 2 * Math.PI * radius; // ~138.2
  const strokeDashoffset = circumference * (1 - progressRatio);

  return (
    <div className="w-full max-w-md mx-auto px-4 py-3 card-glass rounded-2xl border border-zinc-800/80 flex items-center justify-between shadow-lg relative overflow-hidden">
      {/* Top ambient glow if goal reached */}
      {goalReachedToday && (
        <div className="absolute inset-0 bg-accent/5 pointer-events-none animate-pulse" />
      )}

      {/* Circular Progress & Streak */}
      <div className="flex items-center gap-3">
        <div className="relative w-14 h-14 flex items-center justify-center">
          {/* Background Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="28"
              cy="28"
              r={radius}
              className="stroke-zinc-800"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Active Progress Ring */}
            <motion.circle
              cx="28"
              cy="28"
              r={radius}
              className={`${goalReachedToday ? 'stroke-amber-500' : 'stroke-accent'}`}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              strokeLinecap="round"
            />
          </svg>

          {/* Center Icon/Number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Flame 
              size={18} 
              className={goalReachedToday ? 'text-amber-500 animate-bounce' : streak > 0 ? 'text-orange-500' : 'text-zinc-600'} 
              fill={streak > 0 || goalReachedToday ? 'currentColor' : 'none'}
            />
          </div>
        </div>

        {/* Streak & Label */}
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-black font-mono tracking-tight text-white">{streak}</span>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">day streak</span>
          </div>
          <span className="text-[10px] text-zinc-400 font-semibold block leading-none">
            {goalReachedToday ? 'Daily Goal Achieved! 🔥' : 'Keep reading!'}
          </span>
        </div>
      </div>

      {/* Stats Block (Time & XP) */}
      <div className="flex items-center gap-6">
        {/* Timer */}
        <div className="text-right">
          <div className="flex items-center gap-1.5 justify-end text-zinc-300 font-bold text-sm font-mono">
            <Clock size={12} className="text-zinc-500" />
            <span>{formatTime(dailySecondsRead)}</span>
          </div>
          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mt-0.5">
            Goal: {formatTime(dailyGoalSeconds)}
          </span>
        </div>

        {/* XP */}
        <div className="text-right">
          <div className="flex items-center gap-1.5 justify-end text-white font-black text-sm">
            <Award size={14} className="text-amber-400" />
            <span>{xp}</span>
          </div>
          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider block mt-0.5">
            Total XP
          </span>
        </div>
      </div>
    </div>
  );
}
