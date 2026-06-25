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
  return (
    <div className="w-full max-w-md mx-auto px-4 py-2.5 bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 rounded-2xl flex items-center justify-between shadow-md relative overflow-hidden mb-2">
      {/* Top ambient glow if goal reached */}
      {goalReachedToday && (
        <div className="absolute inset-0 bg-accent/5 pointer-events-none animate-pulse" />
      )}

      {/* Streak Badge */}
      <div className="flex items-center gap-1.5">
        <Flame 
          size={16} 
          className={goalReachedToday ? 'text-amber-500 animate-bounce' : streak > 0 ? 'text-orange-500' : 'text-zinc-600'} 
          fill={streak > 0 || goalReachedToday ? 'currentColor' : 'none'}
        />
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-black font-mono tracking-tight text-white">{streak}</span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">streak</span>
        </div>
      </div>

      {/* Timer Progress Indicator */}
      <div className="flex items-center gap-1.5">
        <Clock size={14} className="text-zinc-500" />
        <div className="flex items-baseline gap-1 font-mono text-xs font-bold">
          <span className="text-zinc-200">{formatTime(dailySecondsRead)}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-500">{formatTime(dailyGoalSeconds)}</span>
        </div>
      </div>

      {/* Total XP Badge */}
      <div className="flex items-center gap-1.5">
        <Award size={14} className="text-amber-400" />
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-black text-white">{xp}</span>
          <span className="text-[10px] text-amber-500/80 font-bold uppercase tracking-wider">XP</span>
        </div>
      </div>
    </div>
  );
}
