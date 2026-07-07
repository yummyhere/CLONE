import React from 'react';
import { Phone, MapPin, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const logoSrc = "/src/assets/images/dor_logo_1783407534286.jpg";

  return (
    <footer className="bg-[#F8D8A4] text-[#2c1a11] border-t border-[#2c1a11]/10" id="app-footer">
      {/* 1. Contact Cards Grid Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Phone Card */}
          <a 
            href="tel:03313801071"
            className="flex items-center p-6 bg-[#04142A] border border-[#2c1a11]/15 rounded-xl hover:border-[#2c1a11]/40 hover:bg-white transition-all duration-300 group cursor-pointer shadow-sm"
            id="footer-card-phone"
          >
            <div className="w-12 h-12 rounded-lg bg-[#F8D8A4] flex items-center justify-center text-[#04142A] mr-4 shadow-md group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-sans text-xs uppercase tracking-widest text-[#F8D8A4]/60 font-medium">
                Call us on
              </span>
              <span className="block font-serif text-lg font-semibold text-[white] group-hover:text-[#3e2723] transition-colors mt-0.5">
                03313801071
              </span>
            </div>
          </a>

          {/* Location Card */}
          <div 
            className="flex items-center p-6 bg-[#04142A] border border-[#2c1a11]/15 rounded-xl hover:border-[#2c1a11]/40 hover:bg-white transition-all duration-300 group cursor-pointer shadow-sm"
            onClick={() => setCurrentPage('contact')}
            id="footer-card-location"
          >
            <div className="w-12 h-12 rounded-lg bg-[#F8D8A4] flex items-center justify-center text-[#04142A] mr-4 shadow-md group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-sans text-xs uppercase tracking-widest text-[#F8D8A4]/60 font-medium">
                Location
              </span>
              <span className="block font-serif text-sm font-medium text-[white] group-hover:text-[#3e2723] transition-colors mt-0.5 leading-snug">
                DoR, Business Center, PECHS, Karachi
              </span>
            </div>
          </div>

          {/* Email Card */}
          <a 
            href="mailto:dorkarachi@gmail.com"
            className="flex items-center p-6 bg-[#04142A] border border-[#2c1a11]/15 rounded-xl hover:border-[#2c1a11]/40 hover:bg-white transition-all duration-300 group cursor-pointer shadow-sm"
            id="footer-card-email"
          >
            <div className="w-12 h-12 rounded-lg bg-[#F8D8A4] flex items-center justify-center text-[#04142A] mr-4 shadow-md group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-sans text-xs uppercase tracking-widest text-[#F8D8A4]/60 font-medium">
                Email us on
              </span>
              <span className="block font-serif text-base font-semibold text-[white] group-hover:text-[#3e2723] transition-colors mt-0.5 break-all">
                dorkarachi@gmail.com
              </span>
            </div>
          </a>
        </div>

        {/* Divider line */}
        <hr className="border-[#2c1a11]/15 mb-8" />

        {/* 2. Bottom Footer Brand & Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-4">
          
          {/* Left Brand and Socials */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div 
              onClick={() => setCurrentPage('home')}
              className="flex items-center cursor-pointer mb-4"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#2c1a11]/20">
                <img 
                  src={logoSrc} 
                  alt="Dānish-o-Rāmish Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="ml-3">
                <span className="block font-serif font-bold text-[#2c1a11] tracking-wider text-base">
                  دانش و رامش
                </span>
                <span className="block font-sans text-[10px] uppercase tracking-widest text-[#2c1a11]/70 font-medium">
                  Dānish-o-Rāmish
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-sans text-xs tracking-widest uppercase text-[#2c1a11]/60 font-semibold mr-1">
                Follow Us On :
              </span>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1.5 rounded-full bg-[#2c1a11]/10 hover:bg-[#2c1a11] hover:text-[#ebdcb9] text-[#2c1a11] transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1.5 rounded-full bg-[#2c1a11]/10 hover:bg-[#2c1a11] hover:text-[#ebdcb9] text-[#2c1a11] transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1.5 rounded-full bg-[#2c1a11]/10 hover:bg-[#2c1a11] hover:text-[#ebdcb9] text-[#2c1a11] transition-all cursor-pointer"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Links & Copyright */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <nav className="flex items-center gap-6 mb-4">
              <button 
                onClick={() => setCurrentPage('home')}
                className="font-serif text-sm tracking-wide text-[#2c1a11]/75 hover:text-[#2c1a11] hover:underline cursor-pointer transition-all"
              >
                Home
              </button>
              <button 
                onClick={() => setCurrentPage('courses')}
                className="font-serif text-sm tracking-wide text-[#2c1a11]/75 hover:text-[#2c1a11] hover:underline cursor-pointer transition-all"
              >
                Courses
              </button>
              <button 
                onClick={() => setCurrentPage('contact')}
                className="font-serif text-sm tracking-wide text-[#2c1a11]/75 hover:text-[#2c1a11] hover:underline cursor-pointer transition-all"
              >
                Contact
              </button>
            </nav>
            <p className="font-sans text-xs text-[#2c1a11]/60 font-light tracking-wide">
              © 2025 Dānish-o-Rāmish. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
