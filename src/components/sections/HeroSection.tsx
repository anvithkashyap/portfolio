'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import InkSplash from '../InkSplash';

export default function HeroSection() {
  return (
    <section className="relative flex-shrink-0 w-screen h-screen flex items-center justify-center overflow-hidden">
      {/* Abstract ink background elements */}
      <InkSplash className="w-96 h-96 -top-20 -left-20" delay={0.2} />
      <InkSplash className="w-64 h-64 bottom-10 right-20" delay={0.5} />
      
      {/* Logo as background element */}
      <motion.div
        className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] opacity-20"
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 0.2, scale: 1, rotate: 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
      >
        <Image
          src="/logo.png"
          alt="Abstract logo"
          fill
          className="object-contain mix-blend-luminosity"
          priority
        />
      </motion.div>
      
      {/* Vertical text on left */}
      <motion.div
        className="absolute left-8 top-1/2 -translate-y-1/2 text-vertical"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
          System Architect • Dots Autonomous
        </span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="text-[12vw] font-light tracking-[-0.05em] leading-[0.85] text-[#f5f5f0]">
            <span className="block">ANVITH</span>
            <motion.span 
              className="block text-[#e8e4dc]/20"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            >
              KASHYAP
            </motion.span>
          </h1>
        </motion.div>

        <motion.div
          className="mt-12 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="text-lg tracking-[0.2em] text-[#e8e4dc]/60 uppercase">
            Architecting Autonomous Systems
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 right-12 flex items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
          Scroll
        </span>
        <motion.div
          className="w-12 h-[1px] bg-[#e8e4dc]/40"
          animate={{ scaleX: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-xs text-[#e8e4dc]/40">→</span>
      </motion.div>

      {/* Abstract decorative line */}
      <svg className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" preserveAspectRatio="none">
        <motion.path
          d="M0,100 Q200,20 400,80 T800,60 T1200,90 T1600,40 T2000,100"
          stroke="#e8e4dc"
          strokeWidth="0.5"
          fill="none"
          opacity="0.1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.5 }}
        />
      </svg>
    </section>
  );
}
