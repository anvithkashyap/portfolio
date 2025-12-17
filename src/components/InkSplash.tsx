'use client';

import { motion } from 'framer-motion';

interface InkSplashProps {
  className?: string;
  delay?: number;
}

export default function InkSplash({ className = '', delay = 0 }: InkSplashProps) {
  return (
    <motion.svg
      className={`absolute pointer-events-none ${className}`}
      viewBox="0 0 200 200"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.15 }}
      transition={{ duration: 1.5, delay, ease: 'easeOut' }}
    >
      <defs>
        <filter id="ink-blur">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <path
        d="M100,10 Q130,30 150,60 Q170,90 160,120 Q150,150 120,170 Q90,190 60,170 Q30,150 20,120 Q10,90 30,60 Q50,30 100,10 Z"
        fill="#1a1a1a"
        filter="url(#ink-blur)"
      />
      <circle cx="120" cy="50" r="15" fill="#1a1a1a" opacity="0.5" />
      <circle cx="160" cy="100" r="8" fill="#1a1a1a" opacity="0.3" />
      <ellipse cx="50" cy="140" rx="20" ry="10" fill="#1a1a1a" opacity="0.4" />
    </motion.svg>
  );
}
