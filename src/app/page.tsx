'use client';

import { useRef, useEffect, useState } from 'react';
import CustomCursor from '@/components/CustomCursor';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollX, setScrollX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateMaxScroll = () => container.scrollWidth - container.clientWidth;

    const smoothScroll = () => {
      const diff = targetScrollRef.current - currentScrollRef.current;
      currentScrollRef.current += diff * 0.08;
      
      if (container) {
        container.scrollLeft = currentScrollRef.current;
      }
      
      setScrollX(currentScrollRef.current);
      rafRef.current = requestAnimationFrame(smoothScroll);
    };

    rafRef.current = requestAnimationFrame(smoothScroll);

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const maxScroll = updateMaxScroll();
      const delta = e.deltaY || e.deltaX;
      targetScrollRef.current = Math.max(0, Math.min(maxScroll, targetScrollRef.current + delta * 1.5));
    };

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isMobile]);

  return (
    <>
      {!isMobile && <CustomCursor />}
      
      {/* Ink texture overlay */}
      <div className="fixed inset-0 ink-texture pointer-events-none z-50" />
      
      {/* Progress indicator - desktop only */}
      {!isMobile && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4">
          <div className="w-48 h-[2px] bg-[#1a1a1a] overflow-hidden">
            <div 
              className="h-full bg-[#e8e4dc]/50 transition-transform duration-100"
              style={{ 
                transform: `scaleX(${scrollContainerRef.current ? scrollX / (scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth) : 0})`,
                transformOrigin: 'left'
              }}
            />
          </div>
        </div>
      )}
      
      {/* Main container - horizontal on desktop, vertical on mobile */}
      <div
        ref={scrollContainerRef}
        className={`${isMobile 
          ? 'flex flex-col w-screen min-h-screen overflow-x-hidden overflow-y-auto' 
          : 'flex h-screen w-screen overflow-x-hidden overflow-y-hidden'
        }`}
      >
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>

      {/* SVG Filters for ink effects */}
      <svg className="hidden">
        <defs>
          <filter id="ink-bleed">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
    </>
  );
}
