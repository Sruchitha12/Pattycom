import React from 'react';
import { Coffee, Flame, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { HERO_IMAGES } from '../data/cafeData';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  return (
    <section id="about" className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-500 ${
      isNight ? 'bg-[#1A130E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C68E5C]/10 rounded-full blur-3xl -z-0 pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#C68E5C] mb-3 block">
            01 / Our Story & Atmosphere
          </span>
          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-6 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            A Warm Fireside Retreat in North York
          </h2>
          <p className={`text-base sm:text-lg font-light leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            Pattycom Cafe & Bakery is built on a passion for authentic culinary traditions. From the rich aroma of slow-brewed Turkish coffee to the delicate crunch of pistachio Cold Baklava, every detail is crafted to offer a welcoming escape.
          </p>
        </motion.div>

        {/* Feature Grid with Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          
          {/* Left Column: Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-[#C68E5C]/20 bg-[#E8E2D6] group">
              <img
                src={HERO_IMAGES.cozyAmbiance}
                alt="Pattycom Cafe Cozy Fireplace Lounge"
                className="w-full h-[380px] sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Overlapping Secondary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 z-20 w-48 sm:w-64 rounded-2xl overflow-hidden shadow-2xl border border-[#C68E5C]/30 bg-[#E8E2D6] hidden sm:block"
            >
              <img
                src={HERO_IMAGES.coffeeTea}
                alt="Authentic Turkish Coffee & Tea"
                className="w-full h-36 sm:h-48 object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Floating Experience Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-4 sm:-left-6 z-20 bg-[#2D241E] text-[#F9F7F2] p-4 rounded-2xl shadow-2xl border border-[#C68E5C]/40 flex items-center gap-3.5 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-full bg-[#C68E5C] flex items-center justify-center text-[#2D241E] shadow-md">
                <Flame className="w-5 h-5 fill-[#2D241E] animate-bounce" />
              </div>
              <div>
                <div className="text-[10px] text-[#C68E5C] uppercase tracking-[0.2em] font-semibold">Fireplace Lounge</div>
                <div className="text-xs font-serif font-normal tracking-wide">Cozy & Relaxing</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:pl-6"
          >
            <div className="space-y-4">
              <h3 className={`font-serif text-2xl sm:text-3xl font-normal ${
                isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
              }`}>
                Crafted with Authenticity, Served with Warmth
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed font-light ${
                isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
              }`}>
                Located at <strong className={`font-semibold ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>2737 Keele St Unit: 31</strong>, Pattycom Cafe & Bakery brings together traditional Turkish beverage craftsmanship and freshly baked savory and sweet delights.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed font-light ${
                isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
              }`}>
                Whether you are joining us for a quiet morning coffee, a toasted sudjuk panini lunch, or a cozy evening around our indoor fireplace with a slice of Three Leches cake, our team ensures an exceptionally clean and friendly dining experience.
              </p>
            </div>

            {/* Key Quality Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C68E5C]/20">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20' : 'bg-[#EFE5D3] border-[#C68E5C]/30 shadow-sm'
                }`}
              >
                <Coffee className="w-5 h-5 text-[#C68E5C] mt-0.5 shrink-0" />
                <div>
                  <h4 className={`font-semibold text-sm ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Copper Cezve Coffee
                  </h4>
                  <p className={`text-xs mt-1 font-light ${isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'}`}>
                    Slow-brewed for rich crema and velvety flavor depth.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20' : 'bg-[#EFE5D3] border-[#C68E5C]/30 shadow-sm'
                }`}
              >
                <UtensilsCrossed className="w-5 h-5 text-[#C68E5C] mt-0.5 shrink-0" />
                <div>
                  <h4 className={`font-semibold text-sm ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Daily Fresh Bakery
                  </h4>
                  <p className={`text-xs mt-1 font-light ${isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'}`}>
                    Cold Baklava, Three Leches & freshly toasted paninis.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20' : 'bg-[#EFE5D3] border-[#C68E5C]/30 shadow-sm'
                }`}
              >
                <Flame className="w-5 h-5 text-[#C68E5C] mt-0.5 shrink-0" />
                <div>
                  <h4 className={`font-semibold text-sm ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Fireside Atmosphere
                  </h4>
                  <p className={`text-xs mt-1 font-light ${isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'}`}>
                    Indoor fireplace providing a warm, home-like feel.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20' : 'bg-[#EFE5D3] border-[#C68E5C]/30 shadow-sm'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-[#C68E5C] mt-0.5 shrink-0" />
                <div>
                  <h4 className={`font-semibold text-sm ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Rated 4.9 Stars
                  </h4>
                  <p className={`text-xs mt-1 font-light ${isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'}`}>
                    Highest customer satisfaction and hygiene ratings.
                  </p>
                </div>
              </motion.div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
