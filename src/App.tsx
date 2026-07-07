import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ContactView from './components/ContactView';
import NotFoundView from './components/NotFoundView';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { PageType } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Handle active page views
  const renderPageView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactView />;
      case 'courses':
        return <NotFoundView setCurrentPage={setCurrentPage} />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} />;
    }
  };

  // Conditionally render footer sections
  // Courses (404 Page) doesn't show standard footer elements to focus entirely on the error, matching the reference video.
  const isErrorPage = currentPage === 'courses';

  return (
    <div className="min-h-screen bg-[#fcf9f2] flex flex-col font-sans select-none relative" id="app-root">
      {/* 1. Universal Top Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* 2. Main Page Views wrapped in responsive animations */}
      <main className="flex-grow" id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderPageView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Conditional Newsletter and Footer components */}
      {!isErrorPage && (
        <>
          <Newsletter />
          <Footer setCurrentPage={setCurrentPage} />
        </>
      )}

      {/* 4. Floating WhatsApp Chat Widget */}
      <motion.a
        href="https://wa.me/923313801071?text=Assalam-o-Alaikum%20Danish-o-Ramish%21%20I%20am%20interested%20in%20your%20courses%20and%20cultural%20sessions."
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
        id="whatsapp-floating-button"
      >
        {/* WhatsApp Icon SVG */}
        <svg 
          className="w-6 h-6 fill-current" 
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out font-sans text-sm font-semibold tracking-wide whitespace-nowrap">
          Chat with us
        </span>
      </motion.a>
    </div>
  );
}
