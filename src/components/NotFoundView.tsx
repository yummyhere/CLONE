import React from 'react';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';
import { PageType } from '../types';

interface NotFoundViewProps {
  setCurrentPage: (page: PageType) => void;
}

export default function NotFoundView({ setCurrentPage }: NotFoundViewProps) {
  return (
    <div id="not-found-view" className="bg-[#fcf9f2] min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center space-y-8">
        
        {/* Animated Sprout/Leaf inside Circle Emblem */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', damping: 15 }}
          className="mx-auto w-24 h-24 rounded-full border-2 border-[#81c784] flex items-center justify-center bg-[#e8f5e9]/50 relative"
          id="not-found-icon-container"
        >
          {/* Minimalist leaf/sprout SVG */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#4caf50" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-12 h-12"
          >
            <path d="M12 2a15 15 0 0 0-11 11c0 3.3 2.7 6 6 6 2.3 0 4.5-1.1 5-3 .5 1.9 2.7 3 5 3 3.3 0 6-2.7 6-6A15 15 0 0 0 12 2z" />
            <path d="M12 2v14" />
            <path d="M12 8c2 1 3 3 3 5" />
            <path d="M12 11c-2 1-3 3-3 5" />
          </svg>
          
          {/* Soft outer pulse effect */}
          <span className="absolute inset-0 rounded-full border-2 border-[#81c784] animate-ping opacity-25"></span>
        </motion.div>

        {/* Huge 404 Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-3"
        >
          <h1 className="font-serif text-7xl md:text-8xl font-extrabold text-[#2c1a11] tracking-tighter">
            404
          </h1>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-[#2c1a11]">
            Sorry, the page you visited does not exist.
          </h2>
          <p className="font-sans text-sm text-[#2c1a11]/70 leading-normal max-w-sm mx-auto font-light">
            It may be that the access link is wrong or the file does not exist.
          </p>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="pt-4"
        >
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c1a11] hover:bg-[#3e2723] text-[#ebdcb9] font-serif font-bold text-sm tracking-wider uppercase rounded-lg shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer"
            id="back-home-button"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back Home
          </button>
        </motion.div>

      </div>
    </div>
  );
}
