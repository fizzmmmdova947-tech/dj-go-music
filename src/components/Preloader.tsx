import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3, Zap } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060a] text-white px-4"
      >
        {/* Background glow effects */}
        <div className="absolute w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none animate-pulse delay-500" />

        <div className="relative flex flex-col items-center">
          {/* Animated DJ turntable logo spin */}
          <div className="relative mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="w-24 h-24 rounded-full border-2 border-[#00f0ff]/30 p-2 flex items-center justify-center bg-black/60 shadow-[0_0_30px_rgba(0,240,255,0.3)]"
            >
              <Disc3 className="w-16 h-16 text-[#00f0ff]" />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-7 h-7 text-[#ff0055] animate-bounce" />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-glow-blue">
            DJ GO BEATS
          </h1>

          <p className="text-xs md:text-sm text-gray-400 font-medium tracking-widest uppercase mb-8">
            Initializing Sound & Light Experience
          </p>

          {/* Equalizer animation */}
          <div className="flex items-end gap-1.5 h-10 mb-8">
            {[35, 65, 90, 45, 80, 100, 60, 40, 75, 55].map((h, idx) => (
              <div
                key={idx}
                className="w-1.5 bg-gradient-to-t from-[#00f0ff] to-[#a855f7] rounded-full eq-bar"
                style={{ height: `${(h * progress) / 100}%` }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-64 md:w-80 h-1.5 bg-gray-900 rounded-full overflow-hidden border border-white/10 relative">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="mt-3 text-xs text-gray-400 font-mono tracking-wider">
            {progress}% READY
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
