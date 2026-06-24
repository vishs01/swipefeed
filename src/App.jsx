import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CardDeck from './components/CardDeck';
import BookmarkList from './components/BookmarkList';
import BottomNav from './components/BottomNav';
import Onboarding from './components/Onboarding';
import FeedToggle from './components/FeedToggle';
import DailyProgress from './components/DailyProgress';
import GoalCelebration from './components/GoalCelebration';
import ProfileScreen from './components/ProfileScreen';
import OfflineBanner from './components/OfflineBanner';
import allArticles from './data/articles';
import useReadingSession from './hooks/useReadingSession';
import useFeedAlgorithm from './hooks/useFeedAlgorithm';

export default function App() {
  // ── Onboarding / Profile State ──
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('sf_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  // ── Tab & Feed State ──
  const [activeTab, setActiveTab] = useState('feed');
  const [activeFeed, setActiveFeed] = useState('foryou');

  // ── Swipe History ──
  const [swipedHistory, setSwipedHistory] = useState(() => {
    const saved = localStorage.getItem('sf_swiped_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Derived array of swiped IDs for the feed algorithm
  const swipedIds = swipedHistory.map(h => h.id);

  // ── Offline-First Bookmarks ──
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('sf_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Habit & Streak Hooks ──
  const {
    xp,
    streak,
    longestStreak,
    dailySecondsRead,
    dailyGoalSeconds,
    goalReachedToday,
    addXp,
    incrementSeconds,
    updateDailyGoal,
    getTodayString
  } = useReadingSession();

  // ── Feed Partitioning Algorithm ──
  const { forYouFeed, discoverFeed } = useFeedAlgorithm(allArticles, profile, swipedIds);

  // Determine current active articles feed
  const activeFeedArticles = activeFeed === 'foryou' ? forYouFeed : discoverFeed;

  // ── Celebration Overlay State ──
  const [showCelebration, setShowCelebration] = useState(false);

  // Sync swipes & bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem('sf_swiped_history', JSON.stringify(swipedHistory));
  }, [swipedHistory]);

  useEffect(() => {
    localStorage.setItem('sf_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Active reading timer (runs when app is visible & user is on active screens)
  useEffect(() => {
    let interval = null;
    const isUserEngaged = profile && (activeTab === 'feed' || activeTab === 'saved');

    if (isUserEngaged) {
      interval = setInterval(() => {
        if (document.visibilityState === 'visible' && !showCelebration) {
          incrementSeconds(1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [profile, activeTab, incrementSeconds, showCelebration]);

  // Monitor daily goal completion to trigger celebration once per day
  useEffect(() => {
    if (goalReachedToday) {
      const today = getTodayString();
      const lastCelebrationDate = localStorage.getItem('sf_last_celebration_date');
      
      if (lastCelebrationDate !== today) {
        setShowCelebration(true);
        localStorage.setItem('sf_last_celebration_date', today);
      }
    }
  }, [goalReachedToday, getTodayString]);

  // ── Callbacks ──
  const handleSave = useCallback((article) => {
    // Add to bookmarks
    setBookmarks(prev => {
      if (prev.some(b => b.id === article.id)) return prev;
      return [article, ...prev];
    });

    // Add to history
    setSwipedHistory(prev => [...prev, { id: article.id, category: article.category, action: 'save' }]);

    // Reward XP (+20 for saving)
    addXp(20);
  }, [addXp]);

  const handleDismiss = useCallback((article) => {
    // Add to history
    setSwipedHistory(prev => [...prev, { id: article.id, category: article.category, action: 'skip' }]);

    // Reward XP (+10 for skipping)
    addXp(10);
  }, [addXp]);

  const handleRemoveBookmark = useCallback((id) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  }, []);

  const handleResetFeed = useCallback(() => {
    // Clears swiped history to let user browse again
    setSwipedHistory([]);
  }, []);

  const handleExpandCard = useCallback(() => {
    // Reward XP (+30 for reading takeaways)
    addXp(30);
  }, [addXp]);

  const handleOnboardingComplete = useCallback((newProfile) => {
    setProfile(newProfile);
    updateDailyGoal(newProfile.dailyGoalMinutes);
  }, [updateDailyGoal]);

  const handleUpdateGoal = useCallback((minutes) => {
    updateDailyGoal(minutes);
  }, [updateDailyGoal]);

  const handleResetProfile = useCallback(() => {
    // Clear all localStorage keys matching SwipeFeed namespaces
    const keysToRemove = [
      'sf_user_profile',
      'sf_xp',
      'sf_streak',
      'sf_longest_streak',
      'sf_daily_seconds_read',
      'sf_goal_reached_today',
      'sf_last_read_date',
      'sf_last_celebration_date',
      'sf_swiped_history',
      'sf_bookmarks'
    ];
    keysToRemove.forEach(k => localStorage.removeItem(k));

    // Reset local react state
    setProfile(null);
    setBookmarks([]);
    setSwipedHistory([]);
    setActiveTab('feed');
    setActiveFeed('foryou');
    
    // Hard refresh window to initialize empty state on hooks
    window.location.reload();
  }, []);

  // Onboarding Screen Gate
  if (!profile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex flex-col h-full bg-surface-950 text-zinc-100 select-none">
      
      {/* Offline Banner */}
      <OfflineBanner />

      {/* Goal Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <GoalCelebration 
            streak={streak} 
            onClose={() => setShowCelebration(false)} 
          />
        )}
      </AnimatePresence>

      {/* Main Layout Header */}
      <header className="safe-top shrink-0 relative z-30 bg-surface-950/80 backdrop-blur-md">
        <div className="px-5 pt-3 pb-2 border-b border-zinc-900/60">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center border border-accent/20 animate-pulse-glow">
                <span className="text-accent-glow font-extrabold text-sm">⚡</span>
              </div>
              <h1 className="text-lg font-extrabold tracking-tight text-white">
                Swipe<span className="text-accent">Feed</span>
              </h1>
            </div>
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
              {activeTab === 'feed' 
                ? `${activeFeed === 'foryou' ? 'For You' : 'Discover'} Feed` 
                : activeTab === 'saved' 
                  ? `${bookmarks.length} Bookmarks` 
                  : 'Profile stats'
              }
            </span>
          </div>
        </div>
      </header>

      {/* Dynamic Main Body Content */}
      <main className="flex-1 flex flex-col min-h-0 relative">
        <AnimatePresence mode="wait">
          {activeTab === 'feed' && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col min-h-0 px-2 py-1"
            >
              {/* Daily Progress Tracker Ring */}
              <DailyProgress 
                streak={streak}
                xp={xp}
                dailySecondsRead={dailySecondsRead}
                dailyGoalSeconds={dailyGoalSeconds}
                goalReachedToday={goalReachedToday}
              />

              {/* Feed Toggle Switcher */}
              <FeedToggle 
                activeFeed={activeFeed} 
                onChange={setActiveFeed} 
              />

              {/* Deck Swiper */}
              <CardDeck
                articles={activeFeedArticles}
                onSave={handleSave}
                onDismiss={handleDismiss}
                onReset={handleResetFeed}
                activeFeed={activeFeed}
                onExpandCard={handleExpandCard}
              />
            </motion.div>
          )}

          {activeTab === 'saved' && (
            <motion.div
              key="saved"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col min-h-0 pt-2"
            >
              <BookmarkList
                bookmarks={bookmarks}
                onRemove={handleRemoveBookmark}
              />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col min-h-0 pt-2"
            >
              <ProfileScreen
                profile={profile}
                streak={streak}
                longestStreak={longestStreak}
                xp={xp}
                swipedHistory={swipedHistory}
                onUpdateGoal={handleUpdateGoal}
                onResetProfile={handleResetProfile}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Tab Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        bookmarkCount={bookmarks.length}
      />
    </div>
  );
}
