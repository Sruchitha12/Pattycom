import React from 'react';
import { Coffee, Flame, Sparkles, Utensils, Star, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_US_POINTS } from '../data/cafeData';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#C68E5C]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#C68E5C]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#C68E5C]" />;
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-[#C68E5C]" />;
      case 'Star':
        return <Star className="w-6 h-6 text-[#C68E5C]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#C68E5C]" />;
    }
  };

  return (
    <section id="why-us" className={`py-20 sm:py-28 relative border-t border-[#C68E5C]/15 transition-colors duration-500 overflow-hidden ${
      isNight ? 'bg-[#1A130E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#C68E5C] mb-3 block">
            03 / Verified Customer Praise
          </span>
          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            Why Guests Love Pattycom
          </h2>
          <p className={`text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            Our reputation is built on authentic preparation, pristine cleanliness, and memorable fireside moments reflected across hundreds of genuine customer reviews.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_POINTS.map((point, idx) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`p-8 rounded-3xl border shadow-md hover:shadow-2xl hover:border-[#C68E5C] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                isNight
                  ? 'bg-[#2D241E] border-[#C68E5C]/20 text-[#F9F7F2]'
                  : 'bg-[#EFE5D3] border-[#C68E5C]/30 text-[#2D241E]'
              }`}
            >
              <div>
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-colors shadow-md ${
                    isNight ? 'bg-[#1A130E] group-hover:bg-[#C68E5C]' : 'bg-[#2D241E] group-hover:bg-[#C68E5C]'
                  }`}
                >
                  {getIcon(point.iconName)}
                </motion.div>
                <h3 className={`font-serif text-xl font-normal mb-3 group-hover:text-[#C68E5C] transition-colors ${
                  isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
                }`}>
                  {point.title}
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed font-light ${
                  isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
                }`}>
                  {point.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#C68E5C]/15 flex items-center justify-between text-[11px] font-semibold text-[#C68E5C] tracking-widest uppercase">
                <span>Pillar 0{idx + 1}</span>
                <span className={`group-hover:translate-x-1 transition-transform ${
                  isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
                }`}>✓ Verified</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
