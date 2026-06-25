import { motion } from 'motion/react';
import { Newspaper, Bookmark, User } from 'lucide-react';

const tabs = [
  { id: 'feed', label: 'Feed', icon: Newspaper },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function BottomNav({ activeTab, onTabChange, bookmarkCount }) {
  return (
    <nav className="safe-bottom relative z-50 shrink-0">
      {/* Translucent material with a hairline top border (iOS tab bar) */}
      <div className="bg-surface-950/80 backdrop-blur-2xl hairline-top">
        <div className="flex items-center justify-around px-6 py-2 max-w-md mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                whileTap={{ scale: 0.88 }}
                className="relative flex flex-col items-center gap-1 py-1.5 px-5 rounded-xl transition-colors cursor-pointer"
              >
                <div className="relative">
                  <Icon
                    size={24}
                    className={isActive ? 'text-accent' : 'text-zinc-500'}
                    strokeWidth={isActive ? 2.4 : 1.8}
                  />
                  {tab.id === 'saved' && bookmarkCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] flex items-center justify-center bg-accent rounded-full text-[9px] font-black text-white px-1 border border-surface-950"
                    >
                      {bookmarkCount}
                    </motion.span>
                  )}
                </div>
                <span
                  className={`text-[10px] font-semibold tracking-tight ${
                    isActive ? 'text-accent' : 'text-zinc-500'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
