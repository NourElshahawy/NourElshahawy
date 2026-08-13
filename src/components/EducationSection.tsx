import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const EducationSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-semibold text-foreground mb-5">My Educations</h3>
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl p-8 relative overflow-hidden border border-border">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0">
            <GraduationCap size={22} className="text-primary" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-foreground">Bachelor's Degree in Business Administration</h4>
            <p className="text-sm text-muted-foreground mt-0.5">Mansoura University College of Business</p>
            <p className="text-xs text-primary mt-1">2019 — 2023</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EducationSection;
