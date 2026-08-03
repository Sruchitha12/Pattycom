import React, { useState, useEffect } from 'react';
import { RECURRING_REVIEW_THEMES } from '../data/cafeData';
import { useTheme } from '../context/ThemeContext';
import { Star, Award, CheckCircle2, ChevronLeft, ChevronRight, MessageSquare, Quote, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ReviewsSection: React.FC = () => {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const categories = [
    { id: 'all', label: 'All Reviews (4.9 ★)' },
    { id: 'bakery', label: 'Bakery & Desserts' },
    { id: 'coffee', label: 'Coffee & Tea' },
    { id: 'ambiance', label: 'Fireside Ambiance' },
    { id: 'service', label: 'Service & Cleanliness' }
  ];

  const filteredThemes = RECURRING_REVIEW_THEMES.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  // Auto-play carousel timer
  useEffect(() => {
    if (!isAutoPlay || filteredThemes.length === 0) return;
    const timer = setInterval(() => {
      setActiveCarouselIndex((prev) => (prev + 1) % filteredThemes.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isAutoPlay, filteredThemes.length]);

  const handleNext = () => {
    setIsAutoPlay(false);
    setActiveCarouselIndex((prev) => (prev + 1) % filteredThemes.length);
  };

  const handlePrev = () => {
    setIsAutoPlay(false);
    setActiveCarouselIndex((prev) => (prev - 1 + filteredThemes.length) % filteredThemes.length);
  };

  return (
    <section id="reviews" className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-500 ${
      isNight ? 'bg-[#1A130E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      {/* Dynamic Animated Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [0.9, 1.15, 0.9],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-[#C68E5C]/10 rounded-full blur-3xl"
        />
      </div>

      {/* 1. INFINITE ANIMATED REVIEW TICKER / MARQUEE BANNER */}
      <div className={`w-full py-3 mb-12 overflow-hidden border-y border-[#C68E5C]/20 backdrop-blur-md ${
        isNight ? 'bg-[#2D241E]/70 text-[#C68E5C]' : 'bg-[#EFE5D3]/80 text-[#2D241E]'
      }`}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap gap-8 items-center text-xs font-serif font-normal tracking-wide"
        >
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              <span className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 fill-[#C68E5C] text-[#C68E5C]" />
                "Best Turkish coffee & Cold Baklava in Toronto & GTA!"
              </span>
              <span className="text-[#C68E5C]">•</span>
              <span className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C68E5C]" />
                "Cozy indoor fireplace & super friendly service 10/10"
              </span>
              <span className="text-[#C68E5C]">•</span>
              <span className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 fill-[#C68E5C] text-[#C68E5C]" />
                "Toasted sudjuk panini & fresh çay tea is perfection"
              </span>
              <span className="text-[#C68E5C]">•</span>
              <span className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                "Rated 4.9 Stars with 600+ Verified Customer Reviews"
              </span>
              <span className="text-[#C68E5C]">•</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Rating Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C68E5C]/15 border border-[#C68E5C]/30 mb-4 shadow-sm"
          >
            <div className="flex items-center text-[#C68E5C]">
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  viewport={{ once: true }}
                >
                  <Star className="w-3.5 h-3.5 fill-[#C68E5C]" />
                </motion.span>
              ))}
            </div>
            <span className="text-xs font-bold">4.9 / 5.0 Rating</span>
            <span className="text-xs text-[#C68E5C] font-semibold">• 600+ Google Reviews</span>
          </motion.div>

          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            Customer Experience & Sentiment
          </h2>
          <p className={`text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            What our valued guests love most about Pattycom's authentic brews, cold baklava, and fireside atmosphere.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveCarouselIndex(0);
              }}
              className={`px-4 py-2.5 rounded-full text-[11px] font-medium uppercase tracking-[0.15em] transition-all min-h-[44px] flex items-center justify-center ${
                selectedCategory === cat.id
                  ? 'bg-[#C68E5C] text-[#2D241E] font-bold shadow-lg scale-105'
                  : isNight
                    ? 'bg-[#2D241E] text-[#F9F7F2]/80 hover:text-[#F9F7F2] border border-[#C68E5C]/20'
                    : 'bg-[#EFE5D3] text-[#2D241E]/80 hover:text-[#2D241E] border border-[#C68E5C]/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 2. FEATURED SPOTLIGHT CAROUSEL WITH ANIMATION */}
        {filteredThemes.length > 0 && (
          <div className="mb-14 max-w-4xl mx-auto">
            <div className={`p-6 sm:p-10 rounded-3xl border shadow-2xl relative overflow-hidden ${
              isNight ? 'bg-[#2D241E] border-[#C68E5C]/35 text-[#F9F7F2]' : 'bg-[#EFE5D3] border-[#C68E5C]/40 text-[#2D241E]'
            }`}>
              <Quote className="w-16 h-16 text-[#C68E5C]/15 absolute top-4 right-6 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={filteredThemes[activeCarouselIndex]?.id || activeCarouselIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4 relative z-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#C68E5C]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C68E5C]" />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#C68E5C]/20 text-[#C68E5C] font-semibold">
                      {filteredThemes[activeCarouselIndex]?.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-snug">
                    {filteredThemes[activeCarouselIndex]?.title}
                  </h3>

                  <p className="text-sm sm:text-lg font-light leading-relaxed italic opacity-90">
                    "{filteredThemes[activeCarouselIndex]?.summary}"
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {filteredThemes[activeCarouselIndex]?.highlights.map((h, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#C68E5C]/15 text-[#C68E5C] border border-[#C68E5C]/20">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C68E5C]" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Controls Footer */}
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#C68E5C]/20">
                <div className="flex items-center gap-1.5">
                  {filteredThemes.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setIsAutoPlay(false);
                        setActiveCarouselIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeCarouselIndex
                          ? 'w-8 bg-[#C68E5C]'
                          : 'w-2 bg-[#C68E5C]/30 hover:bg-[#C68E5C]/60'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full border border-[#C68E5C]/40 hover:bg-[#C68E5C] hover:text-[#2D241E] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Previous Review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full border border-[#C68E5C]/40 hover:bg-[#C68E5C] hover:text-[#2D241E] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Next Review"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. REVIEWS GRID WITH MOTION HOVER AND STAGGER */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredThemes.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`p-6 sm:p-8 rounded-3xl border shadow-lg flex flex-col justify-between space-y-4 transition-all duration-300 hover:border-[#C68E5C] ${
                isNight
                  ? 'bg-[#2D241E] border-[#C68E5C]/20 text-[#F9F7F2]'
                  : 'bg-[#FFFFFF] border-[#C68E5C]/30 text-[#2D241E]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-[#C68E5C]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C68E5C]" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#C68E5C]/15 text-[#C68E5C] font-semibold">
                    {review.badge}
                  </span>
                </div>

                <h3 className={`font-serif text-lg font-normal mb-2 ${
                  isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
                }`}>
                  {review.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed font-light mb-4 ${
                  isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
                }`}>
                  "{review.summary}"
                </p>

                <div className="space-y-1.5 pt-2">
                  {review.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#C68E5C]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#C68E5C]/15 flex items-center justify-between text-xs">
                <span className="text-[11px] font-medium opacity-70">Verified Google Business Profile Reviews</span>
                <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-medium">
                  <Award className="w-3.5 h-3.5" />
                  <span>4.9 Star Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
