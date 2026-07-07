import React from 'react';
import { motion } from 'framer-motion';
import { PageType } from '../types';

interface HomeViewProps {
  setCurrentPage: (page: PageType) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  // Use the exact generated image paths
  const heroImage = "/src/assets/images/exact_hero_lantern_1783417091543.jpg";
  const glimpseCalligraphy = "/src/assets/images/glimpse_calligraphy_1783407587612.jpg";
  const glimpseRoom = "/src/assets/images/glimpse_room_1783407603585.jpg";
  const glimpseLamp = "/src/assets/images/glimpse_lamp_1783407619819.jpg";
  const glimpseSpotlight = "/src/assets/images/glimpse_spotlight_1783407636028.jpg";

  // Framer Motion presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 50, damping: 15 } 
    }
  };

  return (
    <div id="home-view" className="bg-[#fcf9f2]">
      {/* 1. Hero / Our Introduction Section */}
      <section 
        className="relative min-h-[80vh] flex items-center justify-start py-16 px-4 md:px-8 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        id="hero-section"
      >
        {/* Subtle gradient overlay to ensure text readability while keeping the lantern image perfectly crisp and visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>

        <div className="relative z-10 max-w-4xl w-full mx-auto md:ml-12">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="p-4 md:p-8 text-white"
            id="intro-box"
          >
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#ebdcb9] tracking-wide mb-6">
              Our Introduction
            </h1>
            <p className="font-sans text-base md:text-lg text-gray-200/90 leading-relaxed font-light text-justify" id="intro-paragraph">
              Dānish-o-Rāmish (DoR) is a community space and institute united as a sanctuary, dedicated to cultural revival and well-being within Karachiites. In a bustling city like Karachi, where rapid urbanization and professional pressures often lead to cultural and spiritual disconnection, and mental health challenges, DoR fills a critical gap. It provides a nurturing haven for individuals to reconnect with their heritage, find emotional balance, and build community, addressing the urgent need for spaces that blend tradition with healing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Learning at DoR Section */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto text-center" id="learning-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#2c1a11] mb-8 relative inline-block">
            Learning at DoR
            <span className="block w-24 h-0.5 bg-[#d5be86] mx-auto mt-3"></span>
          </h2>
          <p className="font-sans text-base md:text-lg text-[#2c1a11]/90 leading-relaxed text-justify md:text-center max-w-4xl mx-auto font-light">
            DoR offers a diverse range of courses and therapeutic experiences that reconnect individuals with their heritage and inner selves. From learning Urdu and Persian poetry, Islamic calligraphy, and geometric art, to hands-on experiences like pottery making, Gamla gardening, and scriptwriting, our offerings are designed to cultivate creativity, mindfulness, and healing. Participants can also engage in vocal Riyaz, yoga and meditation, art therapy, and reflective gatherings like Healing Through Poetry, Rumi Readings, and Wellness Wednesdays. Regular community events such as Open Mics, Qissa Goyi, and Music Nights foster self-expression and connection. Whether you're seeking artistic growth, emotional clarity, or a deeper sense of purpose, DoR provides a sanctuary where tradition meets transformation.
          </p>
        </motion.div>
      </section>

      {/* 3. A Glimpse Into the Atmosphere Section */}
<section
  className="py-20 px-4 bg-[#fcf9f2]"
  id="atmosphere-section"
>
  <div className="max-w-3xl mx-auto">
    <div className="text-center mb-14">
      <h2 className="font-serif text-5xl font-normal text-[#4a2412]">
        A Glimpse Into the Atmosphere
      </h2>
    </div>

    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="columns-2 gap-5"
    >

      {/* Image 1 */}
      <motion.div
        variants={itemVariants}
        className="mb-5 break-inside-avoid overflow-hidden rounded-[28px] shadow-xl"
      >
        <img
          src={glimpseCalligraphy}
          alt=""
          className="w-full h-[360px] object-cover transition duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Image 2 */}
      <motion.div
        variants={itemVariants}
        className="mb-5 break-inside-avoid overflow-hidden rounded-[28px] shadow-xl"
      >
        <img
          src={glimpseRoom}
          alt=""
          className="w-full h-[260px] object-cover transition duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Image 3 */}
      <motion.div
        variants={itemVariants}
        className="mb-5 break-inside-avoid overflow-hidden rounded-[28px] shadow-xl"
      >
        <img
          src={glimpseLamp}
          alt=""
          className="w-full h-[420px] object-cover transition duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Image 4 */}
      <motion.div
        variants={itemVariants}
        className="mb-5 break-inside-avoid overflow-hidden rounded-[28px] shadow-xl"
      >
        <img
          src={glimpseSpotlight}
          alt=""
          className="w-full h-[360px] object-cover transition duration-500 hover:scale-105"
        />
      </motion.div>

    </motion.div>
  </div>
</section>
    </div>
  );
}
