import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaGooglePlay, FaApple } from "react-icons/fa";

const projects = [
  {
    title: 'LUX Hosre',
    image: '/projects/lux.svg',
    types: ['Web','Mobile'],
    liveUrl: 'https://luxhorse.net/',
    description: 'Equestrian marketplace for horse sales, training, boarding, and transportation — bilingual (AR/EN)'
  },
  {
    title: 'JARD',
    image: '/projects/jard.svg',
    types: ['Web','Mobile'],
    liveUrl: 'https://gared.site.jadara.work/',
    description: 'Bilingual (AR/EN) Laravel platform with full RTL support — custom UI styling, pagination, and brand-driven design system'
  },
  {
    title: 'YDA Academy',
    image: '/projects/yda.webp',
    types: ['Web'],
    liveUrl: 'https://www.ydaevents.com/',
    description: 'YDA Academy is a specialized educational platform for healthcare training and professional development.'
  },
  {
    title: 'Adala – AI Legal',
    image: '/projects/adala.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://smartsearchai.sa/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.adala_v2',
    appStoreUrl: 'https://apps.apple.com/us/app/ai-%D8%B9%D8%AF%D8%A7%D9%84%D8%A9/id6754815237',
    description: 'AI-powered platform for legal case management and document analysis.'
  },

  {
    title: 'MERTA',
    image: '/projects/metra.svg',
    types: ['Web'],
    liveUrl: 'https://metrahalagate.com/',
    description: 'Performance-based partner platform with tier levels and reward management.'
  },
  {
    title: 'HLB',
    image: '/projects/hlb.svg',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://hlb.site.jadara.work/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.hlb',
    appStoreUrl: 'https://apps.apple.com/us/app/hbl/id6754815237',
    description: 'Platform for managing field inspections, compliance checks, and audit reports for regulated establishments.'
  },
  {
    title: 'KAPTLF',
    image: '/projects/Metro.svg',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://beta.kaptlf.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.KAPTLF',
    appStoreUrl: 'https://apps.apple.com/us/app/kaptlf/id6769408653',
    description: 'AI-powered lost and found platform for reporting and matching items in the Saudi transport network.'
  },

  {
    title: 'Retreat – Real Estate',
    image: '/projects/Retreat.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://www.retreatksa.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadara.retreat_apartments',
    appStoreUrl: 'https://apps.apple.com/us/app/retreat-ksa/id6739465948',
    description: 'Comprehensive real estate platform for property listings and bookings.'
  },
  {
    title: 'Alsaedan – Real Estate',
    image: '/projects/alsaedan.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://al-saedan.com.sa/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.alsaedan',
    appStoreUrl: 'https://apps.apple.com/us/app/%D8%A2%D9%84-%D8%B3%D8%B9%D9%8A%D8%AF%D8%A7%D9%86-%D9%84%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D8%A7%D8%AA/id6476280699',
    description: 'Real estate digital marketplace for sales, rentals, and asset management.'
  },
  {
    title: 'Nile Gardens',
    image: '/projects/nile_gardens.png',
    types: ['Web'],
    liveUrl: 'https://nile-gardens.com/',
    description: 'A diverse range of products for pet lovers and ornamental plant enthusiasts.'
  },
  {
    title: 'ZAD – Islamic App',
    image: '/projects/zad.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://zadaltqwa.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.zad&hl=en&gl=US',
    appStoreUrl: 'https://apps.apple.com/eg/app/%D8%B2%D8%A7%D8%AF/id6503699755',
    description: 'Islamic daily companion app with Quran, prayer times, and educational content.'
  },
  {
    title: 'Show Gym',
    image: '/projects/gym.svg',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://show-gym.site.jadara.work/landing',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jaadara.show_gym',
    appStoreUrl: 'https://apps.apple.com/us/app/show-gym/id6757421033',
    description: 'Smart platform for discovering gyms, comparing memberships, and managing fitness center subscriptions in Riyadh.'
  },

  {
    title: 'Sahary – Car Rental',
    image: '/projects/sahary.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'http://sahary.com.sa/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.sahari&hl=en&gl=US',
    appStoreUrl: 'https://apps.apple.com/us/app/%D8%B5%D8%AD%D8%A7%D8%B1%D9%89-%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D8%AF%D8%A9/id6478912397',
    description: 'Smart car rental platform with real-time availability tracking.'
  },
  {
    title: 'Ghassili App',
    image: '/projects/Ghasili.webp',
    types: ['Mobile'],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadara.ghassili',
    appStoreUrl: 'https://apps.apple.com/us/app/%D8%BA%D8%B3%D9%8A%D9%84%D9%8A/id6746113365?platform=iphone',
    description: 'Smart solution for laundry and cleaning needs.'
  },
  {
    title: 'Rakayb App',
    image: '/projects/Rakayb.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://rakayb.co/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadara.rakayb_delivery_app',
    appStoreUrl: 'https://apps.apple.com/us/developer/jaadara-co/id1464415015',
    description: 'Transportation and ride-booking application with real-time tracking.'
  },
  {
    title: 'Monsbty – Beauty',
    image: '/projects/Monsbty.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://salony.site.jadara.work/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadara.monsbty',
    appStoreUrl: 'https://apps.apple.com/us/app/%D9%85%D9%86%D8%A7%D8%B3%D8%A8%D8%AA%D9%8A-%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AE%D8%AF%D9%85/id6464461422',
    description: 'Home beauty and personal care marketplace with appointment scheduling.'
  },
  {
    title: 'Standing Committee for Saudi Arbitration Centers',
    image: '/projects/standing.svg',
    types: ['Web'],
    liveUrl: 'https://scsac.org.sa/',
    description: 'Platform for Saudi arbitration centers.'
  },

  {
    title: 'Saudi Association for Exhibitions and Conferences',
    image: '/projects/seca.svg',
    types: ['Web'],
    liveUrl: 'https://seca.site.jadara.work/',
    description: 'Platform for exhibitions and conferences management.'
  },
  {
    title: 'Doaa Zakaria',
    image: '/projects/doaa.png',
    types: ['Web'],
    liveUrl: 'https://www.admin.doaazakaria.com/admin/login',
    description: 'Platform for holistic health, functional medicine, and personalized nutrition.'
  },


  {
    title: 'Al Khaleeji Medical',
    image: '/projects/khaleeji.png',
    types: ['Web'],
    liveUrl: 'https://alkhaleejy-group.com/',
    description: 'Healthcare management platform with custom dashboards.'
  },

  {
    title: 'Daweer – Automotive',
    image: '/projects/Daweer.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://daweer.sa/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadara.daweer',
    appStoreUrl: 'https://apps.apple.com/us/app/daweer/id1601089870',
    description: 'Automotive marketplace and showroom management platform.'
  },

  {
    title: 'Maqaad',
    image: '/projects/maqaad.svg',
    types: ['Web'],
    liveUrl: 'https://maqaad.sa/',
    description: 'Endowment-based organization for child car seat awareness.'
  },
  {
    title: 'Retaam Solutions',
    image: '/projects/retam.png',
    types: ['Web'],
    liveUrl: 'https://retaam.com/',
    description: 'Advanced supply chain management system.'
  },
  {
    title: 'Flyway – Flights',
    image: '/projects/fly.png',
    types: ['Web'],
    liveUrl: 'https://flyway.sa/',
    description: 'AI-enhanced flight booking system with real-time availability.'
  },
  {
    title: 'Course Management',
    image: '/projects/edu.webp',
    types: ['Web'],
    liveUrl: 'https://educita-lms.vercel.app/',
    description: 'Educational platform for course management and learning.'
  },
  {
    title: 'Personal Trainer',
    image: '/projects/Personal.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://trainer.site.jadara.work/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.personaltrainer',
    appStoreUrl: 'https://apps.apple.com/us/app/personal-trainer-app/id6477526776',
    description: 'App connecting service providers with users in various professional fields.'
  },
  {
    title: 'Abu Majed Butchery',
    image: '/projects/Abu.webp',
    types: ['Mobile'],
    // playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.abumajed_butchery',
    appStoreUrl: 'https://apps.apple.com/us/app/%D9%85%D9%84%D8%AD%D9%85%D8%A9-%D8%A3%D8%A8%D9%88-%D9%85%D8%A7%D8%AC%D8%AF/id6469781486',
    description: 'Butchery management and ordering application.'
  },
  {
    title: 'Forums – Saudi Office',
    image: '/projects/Forums.png',
    types: ['Web'],
    liveUrl: 'https://forums.sa/',
    description: 'Unified platform for forums supporting Saudi Vision goals.'
  },
  {
    title: 'Swater – Security',
    image: '/projects/sawater.png',
    types: ['Web'],
    liveUrl: 'https://swater.sa/',
    description: 'Leading Saudi company in security services.'
  },
  {
    title: 'NAVA – Jewelry',
    image: '/projects/nava.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://front.jadara.work/nava/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.jadaara.nava',
    appStoreUrl: 'https://apps.apple.com/us/app/%D9%85%D9%86%D8%AF%D9%88%D8%A8-%D9%86%D8%A7%D9%81%D8%A7/id6471577870',
    description: 'Jewelry inventory and sales management system.'
  },
  {
    title: 'Steps Professional',
    image: '/projects/Steps.png',
    types: ['Web'],
    liveUrl: 'https://steps-pro.sa/',
    description: 'Logistics and financial automation system.'
  },
  {
    title: 'Aldgelbe Law',
    image: '/projects/aldy.webp',
    types: ['Web'],
    liveUrl: 'https://aldgelbelawfirm.com.sa/',
    description: 'Digital legal services hub with consultation booking.'
  },
  {
    title: 'Social Planning',
    image: '/projects/Social.png',
    types: ['Web'],
    liveUrl: 'https://association.site.jadara.work/',
    description: 'Non-profit platform for community initiatives.'
  },
  {
    title: 'Attejarat',
    image: '/projects/Attejarat.png',
    types: ['Web'],
    liveUrl: 'https://attejarat.com.sa/',
    description: 'Business operations and maintenance management.'
  },
  {
    title: 'Parts and More',
    image: '/projects/parts.png',
    types: ['Web'],
    liveUrl: 'https://pmc.com.sa/',
    description: 'Trading platform for original car spare parts.'
  },
  {
    title: 'Rioplast',
    image: '/projects/rio.svg',
    types: ['Web'],
    liveUrl: 'https://rioplast.net/',
    description: 'Advanced plastic manufacturing portal.'
  },
  {
    title: 'Rkn – Reservation',
    image: '/projects/rkn.png',
    types: ['Web'],
    liveUrl: 'https://rkn.site.jadara.work/',
    description: 'Intelligent property reservation system.'
  },


  {
    title: 'Washman',
    image: '/projects/Washman.webp',
    types: ['Web', 'Mobile'],
    liveUrl: 'https://washman.co/',
    description: 'On-demand laundry platform offering pickup, cleaning, and doorstep delivery.'
  }


];

const PROJECTS_PER_PAGE = 9;

const ProjectsSection = () => {
  const [selectedType, setSelectedType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProjects =
    selectedType === 'All'
      ? projects
      : projects.filter((p) => p.types.map(t => t.toLowerCase()).includes(selectedType.toLowerCase()));

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const endIndex = startIndex + PROJECTS_PER_PAGE;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  const categories = ['All', 'Web', 'Mobile'];

  const handleFilterChange = (cat) => {
    setSelectedType(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-base xs:text-lg font-semibold text-foreground">My Projects</h3>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${selectedType === cat
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <AnimatePresence mode="popLayout">
          {currentProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group skills-card2 rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300"            >
              <div className="h-36 xs:h-40 sm:h-44 md:h-48 lg:h-52 overflow-hidden relative  flex items-center justify-center p-4 sm:p-5 md:p-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Overlay with Links */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                      title="Visit Website"
                    >
                      <ExternalLink size={18} className="text-white" />
                    </a>
                  )}
                  {project.playStoreUrl && (

                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                      title="Google Play"
                    >
                      <FaGooglePlay className="w-5 h-5 text-white" />

                    </a>
                  )}
                  {project.appStoreUrl && (

                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors"
                      title="App Store"
                    >
                      <FaApple className="w-5 h-5 text-white" />
                    </a>
                  )}
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <h4 className="text-sm font-semibold text-foreground  transition-colors mb-1">
                  {project.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{project.description}</p>
              </div>
            </motion.div >
          ))
          }
        </AnimatePresence >
      </div >

      {/* Pagination */}
      {
        totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${currentPage === page
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )
      }
    </motion.div >
  );
};

export default ProjectsSection; 