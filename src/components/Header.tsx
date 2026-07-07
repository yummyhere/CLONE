import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const logoSrc = "/src/assets/images/dor_logo_1783407534286.jpg";

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: PageType) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F8D8A4] border-b border-[#2c1a11]/10 px-4 py-3 md:px-8 md:py-4 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center cursor-pointer group"
          id="header-brand"
        >
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-[#2c1a11]/15 shadow-inner transition-transform duration-300 group-hover:scale-105">
            <img 
              src={logoSrc} 
              alt="Dānish-o-Rāmish Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8" id="header-nav-desktop">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id as PageType)}
                className={`font-serif text-base md:text-lg tracking-wide py-1 border-b-2 transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'border-[#2c1a11] text-[#2c1a11] font-semibold' 
                    : 'border-transparent text-[#2c1a11]/75 hover:text-[#2c1a11] hover:border-[#2c1a11]/30'
                }`}
                id={`nav-link-desktop-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex md:hidden p-2 text-[#2c1a11] hover:bg-[#d5be86]/20 rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#F8D8A4] border-t border-[#2c1a11]/10 mt-2"
            id="mobile-dropdown-menu"
          >
            <nav className="flex flex-col py-3 px-2 gap-2">
              {menuItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id as PageType)}
                    className={`font-serif text-lg text-left py-3 px-4 rounded-lg transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-[#2c1a11] text-[#ebdcb9] font-bold shadow-sm' 
                        : 'text-[#2c1a11]/85 hover:bg-[#d5be86]/35'
                    }`}
                    id={`nav-link-mobile-${item.id}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
