import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Zap, Sparkles, BookOpen, Target, Clock, ShieldAlert } from 'lucide-react';

const GOALS = [
  { id: 'career', label: 'Career Growth', desc: 'Stay ahead in my industry', icon: Target, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5' },
  { id: 'financial', label: 'Financial Literacy', desc: 'Make better-informed decisions', icon: Zap, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' },
  { id: 'general', label: 'General Knowledge', desc: 'Be well-rounded and articulate', icon: BookOpen, color: 'text-blue-400 border-blue-500/20 bg-blue-500/5' },
  { id: 'skills', label: 'Skill Building', desc: 'Go deep on specific domains', icon: Sparkles, color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5' },
  { id: 'current', label: 'Staying Current', desc: 'Daily briefing habit', icon: Clock, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
];

const DOMAINS = [
  'AI & Machine Learning',
  'Finance & Markets',
  'Geopolitics & World Affairs',
  'Science & Space',
  'Cyber Security & Privacy',
  'Engineering & Dev Tools',
  'Health & Biotech',
  'Energy & Climate'
];

const DAILY_GOALS = [
  { minutes: 5, label: '☁️ Casual', desc: '5 min/day (Top 5 stories)' },
  { minutes: 10, label: '🔥 Regular', desc: '10 min/day (Solid daily briefing)' },
  { minutes: 15, label: '💪 Serious', desc: '15 min/day (Deep coverage)' },
  { minutes: 30, label: '🧠 Intense', desc: '30 min/day (Full knowledge mode)' },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [selectedGoalMin, setSelectedGoalMin] = useState(10);

  const toggleGoal = (id) => {
    setSelectedGoals(prev => 
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const toggleDomain = (domain) => {
    setSelectedDomains(prev => 
      prev.includes(domain) ? prev.filter(d => d !== domain) : [...prev, domain]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(prev => prev + 1);
    } else {
      const profile = {
        goals: selectedGoals,
        domains: selectedDomains,
        dailyGoalMinutes: selectedGoalMin,
        onboardedAt: new Date().toISOString()
      };
      localStorage.setItem('sf_user_profile', JSON.stringify(profile));
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const progressPercentage = (step / 4) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-surface-950 text-zinc-100 overflow-y-auto px-4 py-8 safe-top safe-bottom">
      {/* Top Header & Progress */}
      <div className="w-full max-w-md mx-auto mb-8 flex items-center justify-between gap-4">
        {step > 1 && step < 4 ? (
          <button onClick={handleBack} className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
            Back
          </button>
        ) : (
          <div className="w-8" />
        )}
        
        {/* Progress Bar */}
        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-accent" 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <span className="text-xs font-mono text-zinc-500">{step}/4</span>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400">
                  What drives you?
                </h1>
                <p className="text-zinc-400 text-sm">
                  We'll customize your feed to align with your personal and professional targets.
                </p>
              </div>

              <div className="space-y-3">
                {GOALS.map(goal => {
                  const Icon = goal.icon;
                  const isSelected = selectedGoals.includes(goal.id);
                  return (
                    <button
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected 
                          ? 'border-accent bg-accent/10 shadow-lg shadow-accent/5' 
                          : 'border-zinc-800 bg-surface-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl border ${goal.color}`}>
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{goal.label}</h3>
                          <p className="text-xs text-zinc-500 mt-0.5">{goal.desc}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-accent border-accent' : 'border-zinc-700'
                      }`}>
                        {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400">
                  What domains interest you?
                </h1>
                <p className="text-zinc-400 text-sm">
                  Select at least two to seed your personalized feed. Don't worry, others populate Discover!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DOMAINS.map(domain => {
                  const isSelected = selectedDomains.includes(domain);
                  return (
                    <button
                      key={domain}
                      onClick={() => toggleDomain(domain)}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-28 transition-all duration-200 cursor-pointer ${
                        isSelected 
                          ? 'border-accent bg-accent/10 shadow-lg shadow-accent/5' 
                          : 'border-zinc-800 bg-surface-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <div className={`w-5 h-5 self-end rounded-full border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-accent border-accent' : 'border-zinc-700'
                      }`}>
                        {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className="font-semibold text-xs leading-snug">{domain}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400">
                  Set your daily goal
                </h1>
                <p className="text-zinc-400 text-sm">
                  Build a daily reading habit. You can change this anytime.
                </p>
              </div>

              <div className="space-y-3">
                {DAILY_GOALS.map(goal => {
                  const isSelected = selectedGoalMin === goal.minutes;
                  return (
                    <button
                      key={goal.minutes}
                      onClick={() => setSelectedGoalMin(goal.minutes)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected 
                          ? 'border-accent bg-accent/10 shadow-lg shadow-accent/5' 
                          : 'border-zinc-800 bg-surface-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <div>
                        <h3 className="font-semibold text-sm">{goal.label}</h3>
                        <p className="text-xs text-zinc-500 mt-1">{goal.desc}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-accent border-accent animate-pulse-glow' : 'border-zinc-700'
                      }`}>
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8 text-center"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent animate-pulse-glow">
                  <Sparkles size={32} />
                </div>
                <h1 className="text-2xl font-bold tracking-tight">Your Profile is Ready!</h1>
                <p className="text-zinc-400 text-sm max-w-xs mx-auto">
                  We've tailored a custom dashboard and curated feeds for your daily learning targets.
                </p>
              </div>

              {/* Profile Card Summary */}
              <div className="card-glass p-5 rounded-3xl text-left border border-zinc-800 space-y-4 max-w-xs mx-auto">
                <div>
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Daily Reading Habit</h4>
                  <p className="text-sm font-semibold text-zinc-200 mt-0.5">
                    {DAILY_GOALS.find(g => g.minutes === selectedGoalMin)?.label.split(' ')[1]} Goal — {selectedGoalMin} mins/day
                  </p>
                </div>
                
                <div>
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Focus Areas</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDomains.map(d => (
                      <span key={d} className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                        {d.split(' & ')[0]}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Primary Drivers</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {selectedGoals.map(g => GOALS.find(goal => goal.id === g)?.label).join(', ')}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Sticky Action */}
      <div className="w-full max-w-md mx-auto mt-8">
        <button
          onClick={handleNext}
          disabled={
            (step === 1 && selectedGoals.length === 0) ||
            (step === 2 && selectedDomains.length < 2)
          }
          className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
            ((step === 1 && selectedGoals.length === 0) || (step === 2 && selectedDomains.length < 2))
              ? 'bg-zinc-800 text-zinc-600 border border-zinc-800/50 cursor-not-allowed'
              : 'bg-white text-black hover:bg-zinc-200 active:scale-98 shadow-xl shadow-white/5'
          }`}
        >
          {step === 4 ? 'Enter Feed' : 'Continue'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
