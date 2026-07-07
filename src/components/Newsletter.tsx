import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const bgImage = "/src/assets/images/bookshelf_bg_1783407565229.jpg";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    
    setLoading(true);
    setError('');

    // Simulate standard server action
    setTimeout(() => {
      setLoading(false);
      setIsSubscribed(true);
      setEmail('');
      
      // Save subscriber to localStorage to make it persist
      const subscribers = JSON.parse(localStorage.getItem('dor_subscribers') || '[]');
      subscribers.push({ email, date: new Date().toISOString() });
      localStorage.setItem('dor_subscribers', JSON.stringify(subscribers));
    }, 1200);
  };

  return (
    <section 
      className="relative py-20 px-4 md:px-8 text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
      id="newsletter-section"
    >
      {/* Heavy dark brown overlay to make text highly readable and atmospheric */}
      <div className="absolute inset-0 bg-[#2c1a11]/85 backdrop-blur-[2px]"></div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <AnimatePresence mode="wait">
          {!isSubscribed ? (
            <motion.div
              key="subscribe-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide mb-4 leading-tight">
                Get Your Self Registered Today
              </h2>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" id="subscribe-form">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter Your Email"
                    className="w-full pl-11 pr-4 py-3 bg-[#fcf9f2] text-[#2c1a11] placeholder-gray-400 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d5be86] focus:border-transparent font-sans text-sm md:text-base transition-all shadow-sm"
                    disabled={loading}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#ebdcb9] hover:bg-[#d5be86] text-[#2c1a11] font-serif font-bold text-sm md:text-base tracking-wider uppercase rounded-lg shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center min-w-[120px]"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-[#2c1a11] border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </form>
              
              {error && (
                <p className="font-sans text-xs text-red-300 mt-2 font-medium">
                  {error}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="subscribe-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20 }}
              className="py-6 flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-[#ebdcb9] rounded-full flex items-center justify-center mb-4 border-2 border-white shadow-lg animate-bounce">
                <Check className="w-8 h-8 text-[#2c1a11]" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-wide mb-3 text-[#ebdcb9]">
                Thank You for Subscribing!
              </h2>
              <p className="font-sans text-sm md:text-base text-gray-200/90 max-w-md mx-auto">
                We have registered your email. You will receive spiritual, artistic, and literary updates from Dānish-o-Rāmish directly to your inbox.
              </p>
              <button
                onClick={() => setIsSubscribed(false)}
                className="mt-6 font-sans text-xs text-gray-300 hover:text-white underline tracking-wider uppercase cursor-pointer"
              >
                Subscribe another email
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
