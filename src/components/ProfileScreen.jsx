import { motion } from 'motion/react';
import { Flame, Award, Clock, BookOpen, RotateCcw, ShieldCheck, Check } from 'lucide-react';

const GOALS_LABELS = {
  career: 'Career Growth',
  financial: 'Financial Literacy',
  general: 'General Knowledge',
  skills: 'Skill Building',
  current: 'Staying Current'
};

const DAILY_GOALS = [
  { minutes: 5, label: '☁️ Casual', desc: '5 min' },
  { minutes: 10, label: '🔥 Regular', desc: '10 min' },
  { minutes: 15, label: '💪 Serious', desc: '15 min' },
  { minutes: 30, label: '🧠 Intense', desc: '30 min' },
];

const DOMAIN_THEMES = {
  'AI & Machine Learning': 'bg-purple-500/10 text-purple-400 border-purple-500/20 progress-purple',
  'Finance & Markets': 'bg-amber-500/10 text-amber-400 border-amber-500/20 progress-amber',
  'Geopolitics & World Affairs': 'bg-teal-500/10 text-teal-400 border-teal-500/20 progress-teal',
  'Science & Space': 'bg-blue-500/10 text-blue-400 border-blue-500/20 progress-blue',
  'Cyber Security & Privacy': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 progress-emerald',
  'Engineering & Dev Tools': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 progress-cyan',
  'Health & Biotech': 'bg-pink-500/10 text-pink-400 border-pink-500/20 progress-pink',
  'Energy & Climate': 'bg-lime-500/10 text-lime-400 border-lime-500/20 progress-lime',
};

const DOMAIN_BAR_COLORS = {
  'AI & Machine Learning': 'bg-purple-500',
  'Finance & Markets': 'bg-amber-500',
  'Geopolitics & World Affairs': 'bg-teal-500',
  'Science & Space': 'bg-blue-500',
  'Cyber Security & Privacy': 'bg-emerald-500',
  'Engineering & Dev Tools': 'bg-cyan-500',
  'Health & Biotech': 'bg-pink-500',
  'Energy & Climate': 'bg-lime-500',
};

export default function ProfileScreen({
  profile,
  streak,
  longestStreak,
  xp,
  swipedHistory = [],
  onUpdateGoal,
  onResetProfile
}) {
  const dailyGoalMinutes = profile?.dailyGoalMinutes || 10;

  // Process history to build Knowledge Map counts
  const categoryCounts = swipedHistory.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const totalSwipes = swipedHistory.length;

  const handleGoalChange = (minutes) => {
    onUpdateGoal(minutes);
    const updatedProfile = { ...profile, dailyGoalMinutes: minutes };
    localStorage.setItem('sf_user_profile', JSON.stringify(updatedProfile));
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pt-2 pb-6">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* User Card */}
        <div className="card-glass p-5 rounded-3xl border border-zinc-800 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck size={10} /> Verified Learner
            </span>
          </div>

          <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <UserIcon />
          </div>
          <h2 className="text-lg font-black text-zinc-100">Knowledge Voyager</h2>
          <p className="text-xs text-zinc-500 mt-0.5">Active since {new Date(profile?.onboardedAt || Date.now()).toLocaleDateString(undefined, {month: 'short', year: 'numeric'})}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card-glass p-4 rounded-2xl border border-zinc-850 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500 border border-orange-500/20 shrink-0">
              <Flame size={20} fill="currentColor" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Streak</span>
              <span className="text-lg font-black text-zinc-200 font-mono leading-none">{streak} <span className="text-[11px] text-zinc-500 font-semibold font-sans">days</span></span>
            </div>
          </div>

          <div className="card-glass p-4 rounded-2xl border border-zinc-850 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
              <Award size={20} />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Total XP</span>
              <span className="text-lg font-black text-zinc-200 font-mono leading-none">{xp} <span className="text-[11px] text-zinc-500 font-semibold font-sans">XP</span></span>
            </div>
          </div>

          <div className="card-glass p-4 rounded-2xl border border-zinc-850 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Best Streak</span>
              <span className="text-lg font-black text-zinc-200 font-mono leading-none">{longestStreak} <span className="text-[11px] text-zinc-500 font-semibold font-sans">days</span></span>
            </div>
          </div>

          <div className="card-glass p-4 rounded-2xl border border-zinc-850 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
              <BookOpen size={20} />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Read Deck</span>
              <span className="text-lg font-black text-zinc-200 font-mono leading-none">{totalSwipes} <span className="text-[11px] text-zinc-500 font-semibold font-sans">cards</span></span>
            </div>
          </div>
        </div>

        {/* Daily Streak Goal Selector */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-850 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-250">Adjust Daily Habit Goal</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Define your daily commitment. Maintaining this rewards +50 XP daily.</p>
          </div>
          
          <div className="grid grid-cols-4 gap-2">
            {DAILY_GOALS.map(goal => {
              const isSelected = dailyGoalMinutes === goal.minutes;
              return (
                <button
                  key={goal.minutes}
                  onClick={() => handleGoalChange(goal.minutes)}
                  className={`py-3 px-1.5 rounded-xl border text-center flex flex-col justify-between items-center transition-all duration-200 cursor-pointer ${
                    isSelected 
                      ? 'border-accent bg-accent/10 shadow-lg' 
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <span className="text-[10px] font-bold text-zinc-200 block truncate">{goal.label.split(' ')[1]}</span>
                  <span className="text-[9px] text-zinc-500 font-bold block mt-1">{goal.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Knowledge Map */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-850 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-250">Personal Knowledge Map</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Distribution of articles swiped or read across domains.</p>
          </div>

          <div className="space-y-3.5">
            {Object.keys(DOMAIN_THEMES).map((domain) => {
              const count = categoryCounts[domain] || 0;
              // Max scale of 15 for display sizing
              const maxScale = Math.max(...Object.values(categoryCounts), 5);
              const progressPct = (count / maxScale) * 100;
              const barColor = DOMAIN_BAR_COLORS[domain];

              return (
                <div key={domain} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-300 truncate max-w-[240px]">{domain}</span>
                    <span className="text-zinc-500 font-mono">{count} read</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-850">
                    <motion.div
                      className={`h-full ${barColor}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Settings Reset */}
        <div className="pt-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (window.confirm("Are you sure you want to reset your profile? This wipes all XP, streaks, and questionnaire data.")) {
                onResetProfile();
              }
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider hover:bg-red-500/20 transition-colors cursor-pointer"
          >
            <RotateCcw size={14} />
            Reset Questionnaire & Profile
          </motion.button>
        </div>

      </div>
    </div>
  );
}

// Inline decorative user icon
function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-zinc-400">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
