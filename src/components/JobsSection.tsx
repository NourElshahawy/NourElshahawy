import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const jobs = [
  {
    company: 'Jadara',
    position: 'Backend Developer – Laravel',
    location: 'Mansoura',
    period: 'Oct 2023 — Present',
    type: 'Full-time',
    description: 'A Saudi-based software company specializing in mobile and web application development for diverse industries.',
    responsibilities: [
      'Engage with clients to discuss project requirements, gather insights, and define system objectives.',
      'Design the overall system architecture and structure a well-optimized database model.',
      'Develop an interactive and efficient admin panel with Filament, streamlining backend management.',
      'Craft a responsive frontend with HTML & CSS, ensuring smooth user interaction and seamless integration.',
      'Connect the frontend to the backend, implementing full functionality and ensuring efficient data flow.',
      'Build a robust API infrastructure, enabling smooth communication between the application\'s components.',
      'Focus on performance optimization, security best practices, and scalable development solutions.',
    ],
  },
  {
    company: 'Al-Wakala Project',
    position: 'Backend Developer – Laravel',
    location: 'Remote',
    period: 'Jan 2025 — Present',
    type: 'Part-time',
    description: 'Working on a specialized platform project alongside my full-time role.',
    responsibilities: [
      'Developed and maintained backend systems using Laravel and PHP.',
      'Built RESTful APIs for seamless frontend-backend integration.',
      'Designed and optimized database schemas for performance.',
      'Implemented secure authentication and authorization systems.',
      'Collaborated with the team to deliver scalable solutions.',
    ],
  },
  {
    company: 'Freelance',
    position: 'Backend Developer – Laravel',
    location: 'Online',
    period: 'Jan 2022 — Oct 2023',
    type: 'Freelance',
    description: 'Worked with various clients to deliver custom web solutions.',
    responsibilities: [
      'Developed and maintained scalable web applications with Laravel and PHP, focusing on performance and security.',
      'Designed and optimized database structures to improve data integrity and retrieval efficiency.',
      'Integrated RESTful APIs for smooth communication between frontend and backend systems.',
      'Implemented modern UI components using HTML, CSS, and JavaScript frameworks to improve user experience.',
      'Worked with cross-functional teams to analyze client requirements and deliver tailored web solutions.',
      'Conducted code reviews, debugging, and performance optimizations to ensure system reliability.',
    ],
  },
];

const JobsSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-sm xs:text-base sm:text-lg font-semibold text-foreground mb-3 xs:mb-4 sm:mb-5">
        Work Experience
      </h3>
      <div className="space-y-2.5 xs:space-y-3 sm:space-y-4">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-lg xs:rounded-xl sm:rounded-2xl p-3 xs:p-4 sm:p-6 md:p-8 relative overflow-hidden border border-border"
          >
            <div className="flex items-start gap-2.5 xs:gap-3 sm:gap-4 mb-2.5 xs:mb-3 sm:mb-4">
              <div className="w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-md xs:rounded-lg sm:rounded-xl bg-muted flex items-center justify-center shrink-0">
                <Briefcase size={16} className="text-primary xs:w-[18px] xs:h-[18px] sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col xs:flex-col sm:flex-row sm:items-start sm:justify-between gap-1 xs:gap-1 sm:gap-2 mb-1">
                  <h4 className="text-xs xs:text-sm sm:text-base font-semibold text-foreground leading-tight">
                    {job.position}
                  </h4>
                  <span className="text-[9px] xs:text-[10px] sm:text-xs text-primary font-medium whitespace-nowrap bg-primary/10 px-1.5 xs:px-2 py-0.5 xs:py-1 rounded-md w-fit">
                    {job.type}
                  </span>
                </div>
                <p className="text-[10px] xs:text-xs sm:text-sm font-medium text-muted-foreground">
                  {job.company} · {job.location}
                </p>
                <p className="text-[9px] xs:text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                  {job.period}
                </p>
              </div>
            </div>

            <p className="text-[10px] xs:text-xs sm:text-sm text-muted-foreground mb-2.5 xs:mb-3 sm:mb-4 leading-relaxed">
              {job.description}
            </p>

            <ul className="space-y-1 xs:space-y-1.5 sm:space-y-2">
              {job.responsibilities.map((resp, i) => (
                <li
                  key={i}
                  className="text-[10px] xs:text-xs sm:text-sm text-muted-foreground flex items-start gap-1.5 xs:gap-2 sm:gap-2.5 leading-relaxed"
                >
                  <span className="w-0.5 h-0.5 xs:w-1 xs:h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary mt-1 xs:mt-1.5 sm:mt-2 shrink-0" />
                  <span className="flex-1">{resp}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default JobsSection;