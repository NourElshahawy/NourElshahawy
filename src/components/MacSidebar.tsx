import React from 'react';
import { Flag, Code, Briefcase, FolderOpen, GraduationCap, Github, Linkedin, Mail, Phone, MessageCircle, File } from 'lucide-react';

interface MacSidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const categories = [
  { id: 'about', label: 'About', icon: Flag },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'jobs', label: 'Jobs', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'education', label: 'Educations', icon: GraduationCap },
];

const socials = [
  { label: 'My Resume', icon: File, url: 'https://drive.google.com/file/d/1_xz1BUvnZdgO7kxdGGL9KMmeAYNTRSWb/view?usp=sharing' },
  { label: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/nader-abdou-306693272/' },
  { label: 'GitHub', icon: Github, url: 'https://github.com/Naderabdou' },
  { label: 'WhatsApp', icon: MessageCircle, url: 'https://wa.me/201147507444' },
  { label: 'Phone', icon: Phone, url: 'tel:+201144249797' },
  { label: 'Email', icon: Mail, url: 'mailto:abdounader04@gmail.com' },
];

const MacSidebar = ({ activeSection, onNavigate }: MacSidebarProps) => {
  return (
    <div
      className="w-14 xs:w-16 sm:w-20 md:w-56 lg:w-64 shrink-0 border-r border-border/30 p-1.5 xs:p-2 sm:p-3 md:p-4 flex flex-col h-full sidebar-scrollable"
      style={{ backgroundColor: 'rgba(30, 27, 43, 0.4)' }}
    >
      {/* Scrollable Content Container */}
      <div className="flex-1  pr-0.5 xs:pr-1">
        {/* Categories */}
        <p className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-white/50 mb-3 px-2 font-semibold">
          Categories
        </p>
        <div className="space-y-0.5 xs:space-y-1 md:space-y-0.5 mb-3 xs:mb-4 sm:mb-6 md:mb-8">
          {categories.map(cat => {
            const Icon = cat.icon;
            const isActive = activeSection === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onNavigate(cat.id)}
                className={`w-full flex items-center justify-center md:justify-start gap-3 px-1.5 xs:px-2 md:px-3 py-1.5 xs:py-2 rounded-md md:rounded-lg text-sm transition-all duration-200 group relative ${isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                title={cat.label}
              >
                <Icon
                  size={16}
                  className={`xs:w-[18px] xs:h-[18px] md:w-4 md:h-4 shrink-0 ${isActive ? 'text-primary' : ''}`}
                />
                <span className="hidden md:inline truncate">{cat.label}</span>

                {/* Tooltip for mobile */}
                <span className="md:hidden absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity z-50">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Social Links */}
        <p className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-white/50 mb-3 px-2 font-semibold">
          Social Link
        </p>
        <div className="space-y-0.5 xs:space-y-1 md:space-y-0.5 pb-3 xs:pb-4">
          {socials.map(social => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center md:justify-start gap-3 px-1.5 xs:px-2 md:px-3 py-1.5 xs:py-2 rounded-md md:rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200 group relative"
                title={social.label}
              >
                <Icon size={16} className="xs:w-[18px] xs:h-[18px] md:w-4 md:h-4 shrink-0" />
                <span className="hidden md:inline truncate">{social.label}</span>

                {/* Tooltip for mobile */}
                <span className="md:hidden absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity z-50">
                  {social.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MacSidebar;