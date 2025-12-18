'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import InkSplash from '../InkSplash';

export default function HeroSection() {
  return (
    <section className="relative flex-shrink-0 w-screen h-screen md:h-screen min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Abstract ink background elements */}
      <InkSplash className="w-48 h-48 md:w-96 md:h-96 -top-10 -left-10 md:-top-20 md:-left-20" delay={0.2} />
      <InkSplash className="w-32 h-32 md:w-64 md:h-64 bottom-10 right-10 md:right-20" delay={0.5} />
      
      {/* Logo as background element */}
      <motion.div
        className="absolute right-[5%] md:right-[10%] top-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[45vw] md:h-[45vw] max-w-[600px] max-h-[600px] opacity-10 md:opacity-20"
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 0.15, scale: 1, rotate: 0 }}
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
      
      {/* Vertical text on left - hidden on mobile */}
      <motion.div
        className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 text-vertical"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
          System Architect • Dots Autonomous
        </span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="text-[18vw] md:text-[12vw] font-light tracking-[-0.05em] leading-[0.85] text-[#f5f5f0]">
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
          className="mt-6 md:mt-12 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="text-sm md:text-lg tracking-[0.15em] md:tracking-[0.2em] text-[#e8e4dc]/60 uppercase">
            Architecting Autonomous Systems
          </p>
        </motion.div>
        
        {/* Mobile role indicator */}
        <motion.p
          className="md:hidden mt-4 text-xs tracking-[0.2em] text-[#e8e4dc]/40 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          System Architect • Dots Autonomous
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 md:bottom-12 right-4 md:right-12 flex items-center gap-2 md:gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
          Scroll
        </span>
        <motion.div
          className="w-8 md:w-12 h-[1px] bg-[#e8e4dc]/40"
          animate={{ scaleX: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-[10px] md:text-xs text-[#e8e4dc]/40">↓</span>
      </motion.div>

      {/* Abstract decorative line */}
      <svg className="absolute bottom-0 left-0 w-full h-16 md:h-32 pointer-events-none" preserveAspectRatio="none">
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
