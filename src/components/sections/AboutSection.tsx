'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="relative flex-shrink-0 w-screen min-h-screen md:h-screen flex items-center overflow-hidden py-16 md:py-0">
      <div className="flex flex-col md:flex-row h-full w-full">
        {/* Left side - Abstract image */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-full relative flex items-center justify-center px-8 md:px-0">
          <motion.div
            className="relative w-[60%] md:w-[70%] h-full md:h-[70%]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            {/* Abstract ink blob background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] rounded-[30%_70%_70%_30%/30%_30%_70%_70%]" />
            
            {/* Abstract image from Unsplash */}
            <motion.img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"
              alt="Abstract art"
              className="absolute inset-4 object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%] mix-blend-luminosity opacity-60"
              initial={{ filter: 'blur(10px)' }}
              whileInView={{ filter: 'blur(0px)' }}
              transition={{ duration: 1.5, delay: 0.3 }}
              viewport={{ once: true }}
            />
            
            {/* Floating accent */}
            <motion.div
              className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-16 h-16 md:w-32 md:h-32 border border-[#e8e4dc]/20 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        </div>

        {/* Right side - Content */}
        <div className="w-full md:w-1/2 h-auto md:h-full flex flex-col justify-center px-6 md:pr-20 md:pl-12 mt-8 md:mt-0">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/40 uppercase mb-4 md:mb-8 block">
              About
            </span>
            
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-[#f5f5f0] mb-6 md:mb-8 leading-tight">
              Building the future<br />
              <span className="text-[#e8e4dc]/40">of autonomous mobility</span>
            </h2>

            <div className="space-y-4 md:space-y-6 text-[#e8e4dc]/70 text-base md:text-lg leading-relaxed max-w-lg">
              <p>
                I&apos;m a Computer Science Engineer from JSS Academy of Technical Education, 
                driven by the endless possibilities of technology.
              </p>
              <p>
                Currently serving as System Architect at{' '}
                <a href="https://dots-autonomous.com" target="_blank" rel="noopener noreferrer" className="text-[#f5f5f0] hover:text-[#e8e4dc] transition-colors">
                  Dots Autonomous
                </a>
                —a deeptech autonomous vehicle startup building infrastructure-led 
                self-driving technology.
              </p>
              <p className="hidden md:block">
                At Dots, I wear multiple hats: architecting cooperative perception systems, 
                V2X communication protocols, and edge computing infrastructure. Being at a startup 
                means I also dive into business strategy, marketing, and finance.
              </p>
              <p className="text-[#f5f5f0]/80 italic border-l-2 border-[#e8e4dc]/20 pl-4">
                Patent holder in autonomous mobility architecture.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              className="flex gap-8 md:gap-16 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[#e8e4dc]/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div>
                <span className="text-2xl md:text-4xl font-light text-[#f5f5f0]">8.75</span>
                <p className="text-[10px] md:text-xs tracking-[0.2em] text-[#e8e4dc]/40 uppercase mt-1 md:mt-2">CGPA</p>
              </div>
              <div>
                <span className="text-2xl md:text-4xl font-light text-[#f5f5f0]">5+</span>
                <p className="text-[10px] md:text-xs tracking-[0.2em] text-[#e8e4dc]/40 uppercase mt-1 md:mt-2">Projects</p>
              </div>
              <div>
                <span className="text-2xl md:text-4xl font-light text-[#f5f5f0]">∞</span>
                <p className="text-[10px] md:text-xs tracking-[0.2em] text-[#e8e4dc]/40 uppercase mt-1 md:mt-2">Curiosity</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Section divider - hidden on mobile */}
      <div className="hidden md:block section-divider absolute right-0 top-1/2 -translate-y-1/2" />
    </section>
  );
}
