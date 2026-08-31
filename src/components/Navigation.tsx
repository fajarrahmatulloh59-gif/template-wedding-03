import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Users, Calendar, Heart, Image as ImageIcon, MapPin, MessageSquareText } from 'lucide-react';

interface NavigationProps {
  showStory: boolean;
  showGallery: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ showStory, showGallery }) => {
  const [activeSection, setActiveSection] = useState<string>('intro');

  const navItems = [
    { id: 'intro', label: 'Home', icon: Home },
    { id: 'mempelai', label: 'Mempelai', icon: Users },
    { id: 'acara', label: 'Acara', icon: Calendar },
    ...(showStory ? [{ id: 'story', label: 'Story', icon: Heart }] : []),
    ...(showGallery ? [{ id: 'gallery', label: 'Galeri', icon: ImageIcon }] : []),
    { id: 'lokasi', label: 'Lokasi', icon: MapPin },
    { id: 'rsvp', label: 'RSVP', icon: MessageSquareText },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-fit pointer-events-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex items-center gap-1 sm:gap-1.5 px-3 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#D6CABA] shadow-lg"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-2.5 sm:px-3 py-1.5 rounded-full flex flex-col sm:flex-row items-center gap-1 text-[10px] sm:text-xs font-sans transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-white font-medium'
                  : 'text-[#6B625B] hover:text-[#2C2825] hover:bg-black/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavTab"
                  className="absolute inset-0 bg-[#7D9080] rounded-full -z-10 shadow-xs"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
};
