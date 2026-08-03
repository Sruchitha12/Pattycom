import React from 'react';
import { Coffee, Star, ChevronDown, MapPin, Flame, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGES } from '../data/cafeData';

interface HeroProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
  onSelectCraving?: (cravingTag: string) => void;
}

// Particle elements for rising coffee steam / fireside embers
const STEAM_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  size: Math.floor(Math.random() * 16) + 10,
  left: `${10 + (i * 7.5)}%`,
  delay: i * 0.4,
  duration: 4 + (i % 3) * 1.5,
}));

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onVisitUs, onSelectCraving }) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-[#2D241E]"
    >
      {/* 1. STRONG MOVING BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Animated Background Video with Slow Continuous Motion Zoom */}
        <motion.div
          animate={{
            scale: [1.02, 1.12, 1.02],
            x: [0, -12, 0],
            y: [0, 8, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
          className="w-full h-full relative"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_IMAGES.heroBg}
            className="w-full h-full object-cover object-center filter brightness-[0.5] contrast-[1.1]"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-barista-preparing-a-coffee-41005-large.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        {/* Dynamic Multi-layer Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D241E] via-[#2D241E]/70 to-[#2D241E]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(45,36,30,0.9)_90%)]" />

        {/* Moving Light Beam / Shimmer Effect across the Hero */}
        <motion.div
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatDelay: 3,
            ease: 'linear',
          }}
          className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#C68E5C]/15 to-transparent skew-x-12 pointer-events-none"
        />

        {/* Moving Ambient Glowing Orbs */}
        <motion.div
          animate={{
            x: [-30, 40, -30],
            y: [-20, 30, -20],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#C68E5C] rounded-full blur-[100px] pointer-events-none"
        />

        <motion.div
          animate={{
            x: [40, -30, 40],
            y: [30, -30, 30],
            scale: [1.1, 0.85, 1.1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5E34] rounded-full blur-[120px] pointer-events-none"
        />

        {/* Floating Steam / Embers Particles Rising Effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-1">
          {STEAM_PARTICLES.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ opacity: 0, y: '100%', scale: 0.5 }}
              animate={{
                opacity: [0, 0.6, 0.8, 0],
                y: ['80%', '-20%'],
                x: [0, (particle.id % 2 === 0 ? 30 : -30), (particle.id % 2 === 0 ? -20 : 20)],
                scale: [0.5, 1.2, 1.8],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: 'easeInOut',
              }}
              style={{
                left: particle.left,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
              className="absolute rounded-full bg-gradient-to-t from-[#C68E5C]/30 to-amber-200/50 blur-sm"
            />
          ))}
        </div>
      </div>

      {/* 2. HERO CONTENT CONTAINER WITH STARTING ENTRANCE ANIMATIONS */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Rating & Live Status Eyebrow Badge (Starting Effect: Drops down with spring) */}
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 14,
            delay: 0.1,
          }}
          className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-[#1A130E]/85 border border-[#C68E5C]/40 backdrop-blur-md mb-6 sm:mb-8 shadow-2xl"
        >
          <div className="flex items-center text-[#C68E5C]">
            <Star className="w-3.5 h-3.5 fill-[#C68E5C]" />
            <span className="ml-1.5 text-xs font-bold text-[#F9F7F2]">4.9 / 5.0</span>
          </div>
          <span className="w-1 h-1 rounded-full bg-[#C68E5C]" />
          <span className="text-xs tracking-wider font-medium text-[#F9F7F2]/90">600+ Google Reviews</span>
          <span className="w-1 h-1 rounded-full bg-[#C68E5C]" />
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Open Today 10 AM – 11 PM</span>
          </div>
          <span className="hidden md:inline w-1 h-1 rounded-full bg-[#C68E5C]" />
          <span className="hidden md:flex text-xs text-[#C68E5C] font-medium items-center gap-1 uppercase tracking-widest text-[10px]">
            <MapPin className="w-3 h-3" /> North York
          </span>
        </motion.div>

        {/* Main Headline (Starting Effect: Scale & Blur Reveal) */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: 'blur(12px)', scale: 0.95 }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#F9F7F2] leading-[1.15] sm:leading-[1.12] mb-5 sm:mb-6 max-w-4xl"
        >
          Where <span className="italic font-serif text-[#C68E5C] underline decoration-[#C68E5C]/30 decoration-wavy decoration-2">Turkish Coffee</span> Heritage Meets Artisanal Bakery
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="text-sm sm:text-lg md:text-xl text-[#F9F7F2]/85 max-w-2xl font-light leading-relaxed mb-8 sm:mb-10 px-2"
        >
          Immerse yourself in authentic copper-cezve brewed coffee, hot rustic tea, handcrafted Cold Baklava, and fresh toasted paninis inside our cozy fireside lounge.
        </motion.p>

        {/* Call to Actions (Mobile First: 48px+ touch targets, glowing borders) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-12 px-2"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onExploreMenu}
            className="w-full sm:w-auto min-h-[50px] px-8 py-4 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-bold text-xs uppercase tracking-[0.18em] transition-all shadow-2xl flex items-center justify-center gap-2.5 relative overflow-hidden group"
          >
            {/* Button Inner Glow Pulse */}
            <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Coffee className="w-4 h-4" />
            <span>Explore Menu & Cravings</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            onClick={onVisitUs}
            className="w-full sm:w-auto min-h-[50px] px-8 py-4 rounded-full bg-[#3D322B]/90 hover:bg-[#4A3D35] text-[#F9F7F2] font-semibold text-xs uppercase tracking-[0.18em] border border-[#C68E5C]/50 hover:border-[#C68E5C] transition-all shadow-xl backdrop-blur-md flex items-center justify-center gap-2.5"
          >
            <Flame className="w-4 h-4 text-[#C68E5C] animate-bounce" />
            <span>Plan Visit & Tour</span>
          </motion.button>
        </motion.div>

        {/* Craving Shortcut Bar (Mobile First: Horizontal Touch Swipe) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="w-full max-w-3xl pt-6 sm:pt-8 border-t border-[#C68E5C]/20"
        >
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#C68E5C] font-semibold mb-3 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Craving Shortcuts</span>
          </div>

          <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 scrollbar-none px-2 text-xs">
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCraving?.('sweet')}
              className="px-4 py-2.5 rounded-full bg-[#3D322B]/90 hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2] border border-[#C68E5C]/35 transition-all font-light shrink-0 flex items-center gap-1.5 shadow-md active:scale-95 min-h-[44px]"
            >
              <span>🍰 Feeling Sweet</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCraving?.('coffee')}
              className="px-4 py-2.5 rounded-full bg-[#3D322B]/90 hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2] border border-[#C68E5C]/35 transition-all font-light shrink-0 flex items-center gap-1.5 shadow-md active:scale-95 min-h-[44px]"
            >
              <span>☕ Sand Coffee Break</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCraving?.('spicy')}
              className="px-4 py-2.5 rounded-full bg-[#3D322B]/90 hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2] border border-[#C68E5C]/35 transition-all font-light shrink-0 flex items-center gap-1.5 shadow-md active:scale-95 min-h-[44px]"
            >
              <span>🌶 Sudjuk Panini Lunch</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCraving?.('refreshing')}
              className="px-4 py-2.5 rounded-full bg-[#3D322B]/90 hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2] border border-[#C68E5C]/35 transition-all font-light shrink-0 flex items-center gap-1.5 shadow-md active:scale-95 min-h-[44px]"
            >
              <span>🌿 Rustic Tea Çay</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#F9F7F2]/60 hover:text-[#C68E5C] transition-colors group cursor-pointer"
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Discover More</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#C68E5C]" />
      </a>
    </section>
  );
};
