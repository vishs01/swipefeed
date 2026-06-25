import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Shield, Globe, Cpu, Radio, MapPin, Newspaper, Sliders, Dumbbell } from 'lucide-react';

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

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedScopes, setSelectedScopes] = useState([]);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [feedVolume, setFeedVolume] = useState(40);

  const toggleScope = (id) => {
    setSelectedScopes(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const toggleRegion = (id) => {
    setSelectedRegions(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      const profile = {
        scopes: selectedScopes,
        regions: selectedRegions,
        feedVolume,
        dailyGoalMinutes: 10,
        onboardedAt: new Date().toISOString()
      };
      localStorage.setItem('sf_user_profile', JSON.stringify(profile));
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const progressPercentage = (step / 3) * 100;

  const canProceed = () => {
    if (step === 1) return selectedScopes.length > 0;
    if (step === 2) return selectedRegions.length > 0;
    return true;
  };

  const getVolumeLabel = () => {
    if (feedVolume <= 20) return 'Fast Filter';
    if (feedVolume <= 40) return 'Daily Briefing';
    if (feedVolume <= 70) return 'Deep Coverage';
    return 'Deep Dive';
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black text-zinc-100 overflow-y-auto px-5 py-8 safe-top safe-bottom">
      {/* Progress */}
      <div className="w-full max-w-md mx-auto mb-8 flex items-center justify-between gap-4">
        {step > 1 ? (
          <button onClick={handleBack} className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer">
            Back
          </button>
        ) : (
          <div className="w-10" />
        )}

        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <span className="text-xs font-mono text-zinc-500">{step}/3</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {/* Step 1: Professional Scope */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  Scope & Interests
                </h1>
                <p className="text-zinc-400 text-sm">
                  Select the intelligence domains and interests you want. We'll route high-signal content from verified sources.
                </p>
              </div>

              <div className="space-y-3">
                {SCOPES.map(scope => {
                  const Icon = scope.icon;
                  const isSelected = selectedScopes.includes(scope.id);
                  return (
                    <button
                      key={scope.id}
                      onClick={() => toggleScope(scope.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-blue-500/50 bg-blue-500/10 shadow-lg shadow-blue-500/5'
                          : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl border ${scope.color}`}>
                          <Icon size={20} />
                        </div>
                        <span className="font-semibold text-sm">{scope.id}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-blue-500 border-blue-500' : 'border-zinc-700'
                      }`}>
                        {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 2: Regional Signals */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  Regional Signals
                </h1>
                <p className="text-zinc-400 text-sm">
                  Select the regions you want high-signal local coverage from.
                </p>
              </div>

              <div className="space-y-3">
                {REGIONS.map(region => {
                  const Icon = region.icon;
                  const isSelected = selectedRegions.includes(region.id);
                  return (
                    <button
                      key={region.id}
                      onClick={() => toggleRegion(region.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-blue-500/50 bg-blue-500/10 shadow-lg shadow-blue-500/5'
                          : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl border ${region.color}`}>
                          <Icon size={20} />
                        </div>
                        <span className="font-semibold text-sm">{region.id}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-blue-500 border-blue-500' : 'border-zinc-700'
                      }`}>
                        {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Step 3: Feed Volume */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  Feed Volume
                </h1>
                <p className="text-zinc-400 text-sm">
                  How many cards do you want in your daily stack?
                </p>
              </div>

              <div className="space-y-6">
                {/* Volume Display */}
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Sliders size={20} className="text-blue-400" />
                    <span className="text-4xl font-black text-white tabular-nums">{feedVolume}</span>
                    <span className="text-sm text-zinc-500 font-medium">cards</span>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold">
                    {getVolumeLabel()}
                  </span>
                </div>

                {/* Slider */}
                <div className="space-y-3">
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={feedVolume}
                    onChange={(e) => setFeedVolume(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-blue-500
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-blue-500/30 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-blue-400"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    <span>Fast Filter</span>
                    <span>Deep Dive</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Action */}
      <div className="w-full max-w-md mx-auto mt-8">
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
            !canProceed()
              ? 'bg-zinc-800 text-zinc-600 border border-zinc-800/50 cursor-not-allowed'
              : 'bg-white text-black hover:bg-zinc-200 active:scale-98 shadow-xl shadow-white/5'
          }`}
        >
          {step === 3 ? 'Enter Feed' : 'Continue'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
