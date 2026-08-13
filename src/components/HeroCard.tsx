import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const HeroCard = () => {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 md:p-8 relative overflow-hidden border border-border"
      >
        <div className="flex flex-col lg:flex-row items-center gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {/* Profile Image - Clickable */}
          <div 
            onClick={() => setIsImageOpen(true)}
            className="w-24 h-24 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-48 lg:h-48 lg:order-2 rounded-lg xs:rounded-xl sm:rounded-2xl overflow-hidden shrink-0 border-2 sm:border-3 md:border-4 border-primary/20 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
          >
            <img
              src="/me2.jpg"
              alt="Nader Abdou"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="flex-1 lg:order-1 text-center lg:text-left">
            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold mb-1.5 xs:mb-2 sm:mb-3 md:mb-4 text-foreground">
              Nader Abdou
            </h1>
            <p className="text-xs xs:text-sm sm:text-base leading-relaxed text-muted-foreground mb-2 xs:mb-3 sm:mb-4 md:mb-6">
              Backend Engineer | PHP & Laravel
            </p>
            <p className="text-[11px] xs:text-xs sm:text-sm md:text-base leading-relaxed text-muted-foreground mb-3 xs:mb-4 sm:mb-5 md:mb-6">
              Skilled Backend Developer in Laravel & PHP, delivering scalable web apps, custom dashboards, and secure bilingual systems with seamless UX. Experienced in API integration, database design, and building solutions across diverse industries.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Image Modal */}
      <AnimatePresence>
        {isImageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsImageOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsImageOpen(false)}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={24} className="text-white" />
            </button>

            {/* Image */}
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src="/me2.jpg"
              alt="Nader Abdou"
              className="max-w-[84vw] max-h-[84vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroCard;