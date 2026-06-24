import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff } from 'lucide-react';

export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="w-full bg-red-500/10 border-b border-red-500/20 text-red-400 py-2.5 px-4 flex items-center justify-center gap-2.5 text-xs font-semibold tracking-wide relative z-50 shrink-0"
        >
          <WifiOff size={14} className="animate-pulse" />
          <span>Offline Mode — Saved articles are fully accessible.</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
