'use client';

import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section className="relative flex-shrink-0 w-screen min-h-screen md:h-screen flex items-center justify-center overflow-hidden py-16 md:py-0">
      {/* Background abstract elements */}
      <motion.svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,500 Q250,300 500,500 T1000,500"
          stroke="#e8e4dc"
          strokeWidth="0.5"
          fill="none"
          opacity="0.1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 3 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M0,600 Q250,400 500,600 T1000,600"
          stroke="#e8e4dc"
          strokeWidth="0.3"
          fill="none"
          opacity="0.05"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 0.5 }}
          viewport={{ once: true }}
        />
      </motion.svg>

      <div className="relative z-10 text-center max-w-4xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/40 uppercase mb-6 md:mb-8 block">
            Get In Touch
          </span>

          <h2 className="text-[12vw] md:text-[8vw] font-light tracking-[-0.03em] text-[#f5f5f0] leading-[0.9] mb-6 md:mb-8">
            Let&apos;s Create<br />
            <span className="text-[#e8e4dc]/30">Something</span>
          </h2>

          <p className="text-base md:text-xl text-[#e8e4dc]/60 max-w-lg mx-auto mb-8 md:mb-12 leading-relaxed">
            Ready to bring your next big idea to life? Let&apos;s collaborate and build something extraordinary together.
          </p>

          {/* Email */}
          <motion.a
            href="mailto:anvithkashyap03@gmail.com"
            className="inline-block text-sm md:text-2xl text-[#f5f5f0] tracking-wide hover:text-[#e8e4dc] transition-colors duration-300 relative group break-all md:break-normal"
            whileHover={{ x: 10 }}
          >
            anvithkashyap03@gmail.com
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-[#e8e4dc]/30 group-hover:bg-[#f5f5f0] transition-colors duration-300" />
          </motion.a>

          {/* Social links */}
          <motion.div
            className="flex justify-center gap-8 md:gap-12 mt-10 md:mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <a
              href="https://www.linkedin.com/in/anvith-kashyap-45422922a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm tracking-[0.2em] text-[#e8e4dc]/50 hover:text-[#f5f5f0] transition-colors duration-300 uppercase"
            >
              LinkedIn
            </a>
            <span className="text-[#e8e4dc]/20">|</span>
            <a
              href="https://github.com/anvithkashyap"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm tracking-[0.2em] text-[#e8e4dc]/50 hover:text-[#f5f5f0] transition-colors duration-300 uppercase"
            >
              GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-16 md:mt-0 md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-[10px] md:text-xs tracking-[0.2em] text-[#e8e4dc]/30 uppercase">
            © 2025 Anvith Kashyap
          </p>
        </motion.div>
      </div>

      {/* Decorative corner elements - hidden on mobile */}
      <div className="hidden md:block absolute top-8 left-8 w-16 h-16 border-l border-t border-[#e8e4dc]/10" />
      <div className="hidden md:block absolute bottom-8 right-8 w-16 h-16 border-r border-b border-[#e8e4dc]/10" />
    </section>
  );
}
