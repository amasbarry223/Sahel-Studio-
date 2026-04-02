'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'done'>('loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase('done');
          setTimeout(() => setLoading(false), 600);
          return 100;
        }
        return prev + Math.random() * 12 + 4;
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0a] flex flex-col items-center justify-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative w-56 h-20 sm:w-72 sm:h-24 mb-10"
          >
            <Image
              src="/images/logo-white.png"
              alt="Sahel Studio"
              fill
              className="object-contain"
              priority
            />
          </motion.div>

          {/* Progressive line */}
          <div className="w-48 sm:w-56 h-[2px] bg-gray-200 dark:bg-gray-800/60 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full origin-left"
              style={{
                background: phase === 'done'
                  ? 'linear-gradient(90deg, #be302d 0%, #be302d 50%, transparent 100%)'
                  : 'linear-gradient(90deg, #be302d 0%, #e04a47 100%)',
              }}
              animate={{
                width: `${Math.min(progress, 100)}%`,
                scaleX: phase === 'done' ? [1, 1.02, 0.95, 1] : 1,
              }}
              transition={{
                width: { duration: 0.1, ease: 'linear' },
                scaleX: { duration: 0.3, ease: 'easeInOut' },
              }}
            />
          </div>

          {/* Percentage text */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'done' ? 0 : 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
            className="mt-5 text-gray-400 dark:text-gray-500 text-xs tracking-[0.25em] font-mono"
          >
            {Math.round(Math.min(progress, 100))}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
