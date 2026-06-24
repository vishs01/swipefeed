import { useState, useEffect, useCallback, useRef } from 'react';

// Get today's date in YYYY-MM-DD format using local time
const getTodayString = () => {
  return new Date().toLocaleDateString('sv'); // sv format is YYYY-MM-DD
};

export default function useReadingSession() {
  const [xp, setXp] = useState(() => {
    return Number(localStorage.getItem('sf_xp') || '0');
  });

  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem('sf_streak') || '0');
  });

  const [longestStreak, setLongestStreak] = useState(() => {
    return Number(localStorage.getItem('sf_longest_streak') || '0');
  });

  const [dailySecondsRead, setDailySecondsRead] = useState(() => {
    const savedDate = localStorage.getItem('sf_last_read_date');
    const today = getTodayString();
    if (savedDate === today) {
      return Number(localStorage.getItem('sf_daily_seconds_read') || '0');
    }
    return 0;
  });

  const [dailyGoalSeconds, setDailyGoalSeconds] = useState(() => {
    // Default to 10 mins (600s) if not set by onboarding
    const profile = JSON.parse(localStorage.getItem('sf_user_profile') || '{}');
    const goalMin = profile.dailyGoalMinutes || 10;
    return goalMin * 60;
  });

  const [goalReachedToday, setGoalReachedToday] = useState(() => {
    const savedDate = localStorage.getItem('sf_last_read_date');
    const today = getTodayString();
    if (savedDate === today) {
      return localStorage.getItem('sf_goal_reached_today') === 'true';
    }
    return false;
  });

  const lastReadDateRef = useRef(localStorage.getItem('sf_last_read_date'));

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem('sf_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('sf_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('sf_longest_streak', longestStreak.toString());
  }, [longestStreak]);

  useEffect(() => {
    localStorage.setItem('sf_daily_seconds_read', dailySecondsRead.toString());
  }, [dailySecondsRead]);

  useEffect(() => {
    localStorage.setItem('sf_goal_reached_today', goalReachedToday.toString());
  }, [goalReachedToday]);

  // Check and update streak status on mount and when date changes
  useEffect(() => {
    const today = getTodayString();
    const lastDate = lastReadDateRef.current;

    if (lastDate && lastDate !== today) {
      const last = new Date(lastDate);
      const curr = new Date(today);
      const diffTime = Math.abs(curr - last);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        // Streak broken
        setStreak(0);
        localStorage.setItem('sf_streak', '0');
      }
      
      // Reset daily progress for new day
      setDailySecondsRead(0);
      setGoalReachedToday(false);
      localStorage.setItem('sf_daily_seconds_read', '0');
      localStorage.setItem('sf_goal_reached_today', 'false');
    }
  }, []);

  // Update dailyGoalMinutes when profile changes
  const updateDailyGoal = useCallback((minutes) => {
    setDailyGoalSeconds(minutes * 60);
  }, []);

  const addXp = useCallback((amount) => {
    setXp((prev) => prev + amount);
  }, []);

  const incrementSeconds = useCallback((seconds = 1) => {
    setDailySecondsRead((prevSeconds) => {
      const nextSeconds = prevSeconds + seconds;
      const today = getTodayString();

      // Check if we hit the goal just now
      if (!goalReachedToday && nextSeconds >= dailyGoalSeconds) {
        setGoalReachedToday(true);
        addXp(50); // Hitting daily goal bonus

        // Calculate streak increment
        const lastDate = lastReadDateRef.current;
        let newStreak = streak;

        if (lastDate !== today) {
          // If read yesterday (or first time), increment
          if (lastDate) {
            const last = new Date(lastDate);
            const curr = new Date(today);
            const diffTime = Math.abs(curr - last);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) {
              newStreak = streak + 1;
            } else {
              newStreak = 1; // Streak restarted
            }
          } else {
            newStreak = 1; // First streak day
          }
          
          setStreak(newStreak);
          setLongestStreak((prevLongest) => Math.max(prevLongest, newStreak));
          
          lastReadDateRef.current = today;
          localStorage.setItem('sf_last_read_date', today);
        }
      }

      return nextSeconds;
    });
  }, [goalReachedToday, dailyGoalSeconds, streak, addXp]);

  return {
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
  };
}
