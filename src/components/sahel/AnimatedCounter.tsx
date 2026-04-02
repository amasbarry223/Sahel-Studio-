'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
  variant?: 'card' | 'minimal';
}

export default function AnimatedCounter({
  target,
  suffix,
  label,
  icon,
  variant = 'card',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  if (variant === 'minimal') {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center p-4 sm:p-6"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-crimson/10 text-crimson mb-4">
          {icon}
        </div>
        <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
          {count}
          <span className="text-crimson">{suffix}</span>
        </div>
        <p className="text-gray-400 text-sm sm:text-base">{label}</p>
      </motion.div>
    );
  }

  // card variant
  return (
    <div
      ref={ref}
      className="p-5 rounded-xl bg-surface border border-gray-800 text-center shadow-sm hover:shadow-md hover:border-crimson/20 transition-all duration-300"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-crimson/10 text-crimson mb-3">
        {icon}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
        {count}
        <span className="text-crimson">{suffix}</span>
      </div>
      <p className="text-gray-400 text-xs sm:text-sm">{label}</p>
    </div>
  );
}
