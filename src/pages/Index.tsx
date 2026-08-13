import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import MacSidebar from '@/components/MacSidebar';
import HeroCard from '@/components/HeroCard';
import SkillsSection from '@/components/SkillsSection';
import JobsSection from '@/components/JobsSection';
import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import { FaExpand } from 'react-icons/fa';

const Index = () => {
  const [activeSection, setActiveSection] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Title change on tab switch
  useEffect(() => {
    const originalTitle = "Nader Abdou | Backend Engineer";

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = "Back to the Portfolio 👀َ";
      } else {
        document.title = originalTitle;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Scroll detection to update active section automatically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'jobs', 'projects', 'education'];
      const container = contentRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;

      // Check if scrolled to bottom (for last section)
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;

      if (isAtBottom) {
        // If at bottom, activate last section (education)
        if (activeSection !== 'education') {
          setActiveSection('education');
        }
        return;
      }

      let foundSection = '';
      let smallestDistance = Infinity;

      // Find which section is most visible in viewport
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top - containerRect.top;
          const elementBottom = rect.bottom - containerRect.top;

          // Calculate how much of the section is visible
          const visibleTop = Math.max(0, elementTop);
          const visibleBottom = Math.min(clientHeight, elementBottom);
          const visibleHeight = visibleBottom - visibleTop;

          // Section is considered active if:
          // 1. It's in the viewport
          // 2. Its top is within 150px of container top OR
          // 3. It has the most visible content
          if (visibleHeight > 0) {
            const distance = Math.abs(elementTop);

            if (elementTop <= 150 && elementTop >= -100) {
              if (distance < smallestDistance) {
                smallestDistance = distance;
                foundSection = sectionId;
              }
            }
          }
        }
      });

      if (foundSection && foundSection !== activeSection) {
        setActiveSection(foundSection);
      }
    };

    const container = contentRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      // Don't auto-activate on mount - wait for user interaction
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleMinimize = () => {
    const mainWindow = document.querySelector('.mac-main-window');
    if (mainWindow) {
      mainWindow.classList.add('scale-95', 'opacity-50');
      setTimeout(() => {
        mainWindow.classList.remove('scale-95', 'opacity-50');
      }, 300);
    }
  };

  return (
    <div
      className={`min-h-screen animated-gradient-bg flex items-center justify-center ${isFullscreen ? 'p-0 xs:p-2 sm:p-4 md:p-6 lg:p-10' : 'p-0 xs:p-2 sm:p-4 md:p-6 lg:p-8'
        }`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className={`mac-main-window w-full ${isFullscreen ? 'max-w-[1400px]' : 'max-w-[1200px]'
          } h-screen xs:h-screen sm:h-[95vh] md:h-[90vh] backdrop-blur-xl rounded-none xs:rounded-lg sm:rounded-xl md:rounded-2xl border-0 xs:border sm:border border-border overflow-hidden flex flex-col shadow-2xl`}
        style={{ backgroundColor: 'rgba(113, 119, 144, 0.25)' }}
      >
        {/* macOS Title Bar */}
        <div
          className="flex items-center gap-1.5 xs:gap-2 px-2 xs:px-3 sm:px-4 md:px-5 py-1.5 xs:py-2 sm:py-2.5 md:py-3 border-b border-border bg-card/80 shrink-0"
          style={{ backgroundColor: 'rgba(30, 27, 43, 0.4)' }}
        >
          {/* macOS Buttons */}
          <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2">
            <button
              className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors group relative cursor-pointer"
              title="Close"
            >
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-red-900 text-xs font-bold leading-none">
                ×
              </span>
            </button>

            <button
              onClick={handleMinimize}
              className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors group relative cursor-pointer"
              title="Minimize"
            >
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-yellow-900 text-xs font-bold leading-none">
                −
              </span>
            </button>

            <button
              onClick={toggleFullscreen}
              className="w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors group relative cursor-pointer"
              title="Fullscreen"
            >
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-green-900 text-[10px] font-bold leading-none">
                <FaExpand />
              </span>
            </button>
          </div>

          <div className="flex-1" />

          <div className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full overflow-hidden border border-border">
            <img
              src="/me.jpg"
              alt="Nader"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar - Always visible with Mac design */}
          <MacSidebar
            activeSection={activeSection}
            onNavigate={scrollToSection}
          />

          {/* Content */}
          <div
            ref={contentRef}
            className="flex-1 overflow-y-auto p-2 xs:p-3 sm:p-4 md:p-6 lg:p-8 space-y-4 xs:space-y-6 sm:space-y-8 md:space-y-10"
          >
            <div id="about">
              <HeroCard />
            </div>

            <div id="skills">
              <SkillsSection />
            </div>

            <div id="jobs">
              <JobsSection />
            </div>

            <div id="projects">
              <ProjectsSection />
            </div>

            <div id="education">
              <EducationSection />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Index;