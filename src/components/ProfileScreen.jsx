import { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Award, Clock, BookOpen, RotateCcw, ShieldCheck, Check, Cpu, Shield, Globe, Radio, MapPin, Newspaper, Sliders, Dumbbell } from 'lucide-react';

const SCOPES = [
  { id: 'AI Engineering', icon: Cpu, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
  { id: 'Cyber Threat Intel', icon: Shield, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
  { id: 'Sovereign Defense Strategy', icon: Radio, color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
  { id: 'APAC Security Frameworks', icon: Globe, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
  { id: 'Lifestyle & Wellness', icon: Dumbbell, color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
];

const REGIONS = [
  { id: 'London Metro Insights', icon: MapPin, color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
  { id: 'India National News', icon: Newspaper, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  { id: 'Tamil Nadu Regional Feeds', icon: Globe, color: 'text-orange-400 border-orange-500/30 bg-orange-500/10' },
];

const PILLAR_THEMES = {
  'Deep Tech & AI': { bar: 'bg-purple-500', label: 'text-purple-400' },
  'Defense & Cyber Intel': { bar: 'bg-emerald-500', label: 'text-emerald-400' },
  'India & Tamil Nadu': { bar: 'bg-amber-500', label: 'text-amber-400' },
  'London & UK': { bar: 'bg-blue-500', label: 'text-blue-400' },
  'Lifestyle & Wellness': { bar: 'bg-rose-500', label: 'text-rose-400' },
};

export default function ProfileScreen({
  profile,
  streak,
  longestStreak,
  xp,
  swipedHistory = [],
  onUpdateProfile,
  onResetProfile
}) {
  const [editingScopes, setEditingScopes] = useState(profile?.scopes || []);
  const [editingRegions, setEditingRegions] = useState(profile?.regions || []);
  const [editingVolume, setEditingVolume] = useState(profile?.feedVolume || 40);
  const [hasChanges, setHasChanges] = useState(false);

  const totalSwipes = swipedHistory.length;

  // Knowledge Map counts
  const categoryCounts = swipedHistory.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const toggleScope = (id) => {
    setEditingScopes(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
    setHasChanges(true);
  };

  const toggleRegion = (id) => {
    setEditingRegions(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
    setHasChanges(true);
  };

  const handleVolumeChange = (val) => {
    setEditingVolume(val);
    setHasChanges(true);
  };

  const handleSaveChanges = () => {
    const updatedProfile = {
      ...profile,
      scopes: editingScopes,
      regions: editingRegions,
      feedVolume: editingVolume,
    };
    localStorage.setItem('sf_user_profile', JSON.stringify(updatedProfile));
    if (onUpdateProfile) onUpdateProfile(updatedProfile);
    setHasChanges(false);
  };

  const getVolumeLabel = () => {
    if (editingVolume <= 20) return 'Fast Filter';
    if (editingVolume <= 40) return 'Daily Briefing';
    if (editingVolume <= 70) return 'Deep Coverage';
    return 'Deep Dive';
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pt-2 pb-6">
      <div className="max-w-md mx-auto space-y-5">

        {/* User Card */}
        <div className="card-glass p-5 rounded-3xl border border-zinc-800 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck size={10} /> Verified
            </span>
          </div>
          <div className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-3">
            <UserIcon />
          </div>
          <h2 className="text-lg font-black text-zinc-100">Intelligence Analyst</h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Active since {new Date(profile?.onboardedAt || Date.now()).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={<Flame size={18} fill="currentColor" />} iconClass="text-orange-500 bg-orange-500/10 border-orange-500/20" label="Streak" value={streak} unit="days" />
          <StatCard icon={<Award size={18} />} iconClass="text-amber-400 bg-amber-500/10 border-amber-500/20" label="Total XP" value={xp} unit="XP" />
          <StatCard icon={<Clock size={18} />} iconClass="text-blue-400 bg-blue-500/10 border-blue-500/20" label="Best Streak" value={longestStreak} unit="days" />
          <StatCard icon={<BookOpen size={18} />} iconClass="text-emerald-400 bg-emerald-500/10 border-emerald-500/20" label="Read Deck" value={totalSwipes} unit="cards" />
        </div>

        {/* Professional Scope Chips */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-200">Scope &amp; Interests</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Toggle your domains and interests</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {SCOPES.map(scope => {
              const isSelected = editingScopes.includes(scope.id);
              const Icon = scope.icon;
              return (
                <button
                  key={scope.id}
                  onClick={() => toggleScope(scope.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-500/50 bg-blue-500/15 text-blue-300'
                      : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <Icon size={13} />
                  {scope.id}
                  {isSelected && <Check size={11} strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Regional Signals Chips */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-200">Regional Signals</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Toggle your local coverage regions</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map(region => {
              const isSelected = editingRegions.includes(region.id);
              const Icon = region.icon;
              return (
                <button
                  key={region.id}
                  onClick={() => toggleRegion(region.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-500/50 bg-blue-500/15 text-blue-300'
                      : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <Icon size={13} />
                  {region.id}
                  {isSelected && <Check size={11} strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feed Volume Slider */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-zinc-200">Feed Volume</h3>
              <p className="text-xs text-zinc-500 mt-0.5">Daily card stack budget</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Sliders size={14} className="text-blue-400" />
              <span className="text-lg font-black text-white tabular-nums">{editingVolume}</span>
              <span className="text-[10px] text-zinc-500 font-bold">{getVolumeLabel()}</span>
            </div>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={editingVolume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-blue-500
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-400"
          />
          <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            <span>10</span>
            <span>100</span>
          </div>
        </div>

        {/* Save Changes Button */}
        {hasChanges && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSaveChanges}
            className="w-full py-3 px-4 rounded-xl bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-500/20 cursor-pointer"
          >
            Save Changes
          </motion.button>
        )}

        {/* Knowledge Map */}
        <div className="card-glass p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-200">Knowledge Map</h3>
            <p className="text-xs text-zinc-500 mt-0.5">Articles read across pillars</p>
          </div>
          <div className="space-y-3">
            {Object.keys(PILLAR_THEMES).map((pillar) => {
              const count = categoryCounts[pillar] || 0;
              const maxScale = Math.max(...Object.values(categoryCounts), 5);
              const progressPct = (count / maxScale) * 100;
              const theme = PILLAR_THEMES[pillar];
              return (
                <div key={pillar} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-300 truncate max-w-[220px]">{pillar}</span>
                    <span className="text-zinc-500 font-mono">{count}</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                    <motion.div
                      className={`h-full ${theme.bar}`}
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

        {/* Reset */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            if (window.confirm('Reset your profile? This wipes all XP, streaks, and preferences.')) {
              onResetProfile();
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <RotateCcw size={14} />
          Reset Profile
        </motion.button>

      </div>
    </div>
  );
}

function StatCard({ icon, iconClass, label, value, unit }) {
  return (
    <div className="card-glass p-4 rounded-2xl border border-zinc-800 flex items-center gap-3">
      <div className={`p-2 rounded-xl border shrink-0 ${iconClass}`}>
        {icon}
      </div>
      <div>
        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">{label}</span>
        <span className="text-lg font-black text-zinc-200 font-mono leading-none">
          {value} <span className="text-[11px] text-zinc-500 font-semibold font-sans">{unit}</span>
        </span>
      </div>
    </div>
  );
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-zinc-400">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
