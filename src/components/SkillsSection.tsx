import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Livewire', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/livewire/livewire-original.svg' },
  { name: 'RESTful APIs', icon: 'https://cdn-icons-png.flaticon.com/512/2164/2164832.png' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'FilamentPHP', icon: 'https://avatars.githubusercontent.com/u/64450473?s=200&v=4' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Alpine.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/alpinejs/alpinejs-original.svg' },
  { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'jQuery', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg' },
  { name: 'AJAX', icon: 'https://icons.veryicon.com/png/Internet%20%26%20Web/Web%20Developer/ajax.png' },
  { name: 'OOP', icon: 'https://cdn-icons-png.flaticon.com/512/5815/5815526.png' },
  { name: 'Design Patterns', icon: 'https://cdn-icons-png.flaticon.com/512/1705/1705312.png' },
  { name: 'Caching', icon: 'https://cdn-icons-png.flaticon.com/512/2920/2920277.png' },
  { name: 'Payment Integration', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0q9Gu8alH5fwWSPwJibjx0UJSLINf6WvaQ&s' },
  { name: 'Multi-language', icon: 'https://cdn-icons-png.flaticon.com/512/3898/3898082.png' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
];

const SkillsSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-semibold text-foreground mb-5">My Skills</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
            className="flex flex-col items-center gap-2 p-4 bg-secondary skills-card rounded-xl border border-border hover:border-primary/30 hover:scale-105 transition-all duration-200 cursor-default"
          >
            <img src={skill.icon} alt={skill.name} className="w-10 h-10 object-contain" loading="lazy" />
            <span className="text-[10px] sm:text-xs md:text-sm text-muted-foreground text-center font-medium">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillsSection;