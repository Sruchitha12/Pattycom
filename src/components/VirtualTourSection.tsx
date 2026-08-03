import React, { useState } from 'react';
import { Flame, Coffee, Sparkles, Wifi, MapPin, Volume2, VolumeX, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_IMAGES } from '../data/cafeData';

interface Hotspot {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  features: string[];
  xPercent: number; // Position percentage X on tour map
  yPercent: number; // Position percentage Y on tour map
}

const TOUR_HOTSPOTS: Hotspot[] = [
  {
    id: 'fireplace',
    name: 'Indoor Fireplace Lounge',
    subtitle: 'Warm & Cozy Ambiance',
    description: 'Our centerpiece indoor fireplace surrounded by plush leather armchairs and soft ambient lighting. Perfect for autumn & winter evening conversations.',
    image: HERO_IMAGES.cozyAmbiance,
    icon: <Flame className="w-5 h-5 text-amber-400" />,
    features: ['Glowing Indoor Fireplace', 'Comfortable Seating', 'Warm Ambient Lighting'],
    xPercent: 28,
    yPercent: 42
  },
  {
    id: 'cezve_bar',
    name: 'Copper Cezve Coffee Station',
    subtitle: 'Sand-Brewed Turkish Coffee',
    description: 'Watch master baristas slow-brew authentic finely ground coffee over heated sand in traditional copper cezves, yielding thick golden foam.',
    image: HERO_IMAGES.coffeeTea,
    icon: <Coffee className="w-5 h-5 text-[#C68E5C]" />,
    features: ['Heated Sand Pit', 'Copper Cezve Brews', 'Crystal Tulip Tea Glasses'],
    xPercent: 62,
    yPercent: 35
  },
  {
    id: 'bakery_case',
    name: 'Fresh Bakery & Cold Baklava Display',
    subtitle: 'Handcrafted Daily Desserts',
    description: 'Chilled glass showcase displaying our signature Cold Baklava, Three Leches Cake, French Macarons, and traditional oven Sütlaç.',
    image: HERO_IMAGES.bakerySpread,
    icon: <Sparkles className="w-5 h-5 text-[#C68E5C]" />,
    features: ['Signature Cold Baklava', 'Pistachio Phyllo', 'Fresh Daily Baking'],
    xPercent: 78,
    yPercent: 65
  },
  {
    id: 'sunlit_seating',
    name: 'Quiet Work & Study Seating',
    subtitle: 'Spacious Tables & Wi-Fi',
    description: 'Sunlit corner tables equipped with high-speed Wi-Fi and power outlets, ideal for quiet reading, remote work, or intimate catch-ups.',
    image: HERO_IMAGES.heroBg,
    icon: <Wifi className="w-5 h-5 text-emerald-400" />,
    features: ['Free High-Speed Wi-Fi', 'Power Outlets', 'Spacious Seating'],
    xPercent: 38,
    yPercent: 72
  }
];

export const VirtualTourSection: React.FC<{ isNightMode?: boolean }> = ({ isNightMode }) => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(TOUR_HOTSPOTS[0]);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = React.useRef<AudioContext | null>(null);

  // Web Audio API ambient fireplace sound generator (soothing white noise synth)
  const toggleAmbianceSound = () => {
    if (isAudioPlaying) {
      if (audioRef.current) {
        audioRef.current.close();
        audioRef.current = null;
      }
      setIsAudioPlaying(false);
    } else {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioRef.current = ctx;

        // Gentle noise buffer for crackling fireplace ambience
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(350, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start();
        setIsAudioPlaying(true);
      } catch (e) {
        console.error("Audio synth error:", e);
      }
    }
  };

  return (
    <section id="tour" className="py-20 sm:py-28 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C68E5C]/15 border border-[#C68E5C]/30 text-[#C68E5C] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Eye className="w-3.5 h-3.5" />
            <span>Digital Atmosphere</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-wide mb-4">
            Interactive Virtual Cafe Tour
          </h2>
          <p className="text-sm sm:text-base font-light text-[#F9F7F2]/70 dark:text-[#F9F7F2]/70 leading-relaxed">
            Explore Pattycom's cozy interior, sand-brewed coffee station, and glowing fireplace lounge before you arrive in person.
          </p>
        </div>

        {/* Tour Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Interactive Map Visual Stage */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#C68E5C]/30 shadow-2xl group bg-[#2D241E]">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
              <motion.img
                key={activeHotspot.id}
                src={HERO_IMAGES.cozyAmbiance}
                alt="Pattycom Interior Map"
                initial={{ scale: 1.1, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D241E] via-transparent to-black/30" />

              {/* Hotspot Pins */}
              {TOUR_HOTSPOTS.map((hotspot) => {
                const isActive = activeHotspot.id === hotspot.id;

                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setActiveHotspot(hotspot)}
                    style={{
                      left: `${hotspot.xPercent}%`,
                      top: `${hotspot.yPercent}%`
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group/pin z-20 focus:outline-none"
                  >
                    {/* Pulsing ring */}
                    <div
                      className={`absolute -inset-3 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-[#C68E5C]/40 animate-ping'
                          : 'bg-white/20 group-hover/pin:bg-[#C68E5C]/30'
                      }`}
                    />

                    {/* Pin button */}
                    <div
                      className={`relative px-3 py-2 rounded-full border flex items-center gap-1.5 shadow-xl transition-all duration-300 ${
                        isActive
                          ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 scale-110'
                          : 'bg-[#2D241E]/90 text-[#F9F7F2] border-[#C68E5C]/40 hover:bg-[#C68E5C] hover:text-[#2D241E]'
                      }`}
                    >
                      {hotspot.icon}
                      <span className="font-serif text-xs font-semibold whitespace-nowrap hidden sm:inline">
                        {hotspot.name}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Map Footer Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-20 bg-[#2D241E]/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#C68E5C]/20">
                <span className="text-xs font-light text-[#F9F7F2]/80 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C68E5C]" />
                  <span>Click hotspots on map to explore zones</span>
                </span>

                <button
                  onClick={toggleAmbianceSound}
                  className="px-3 py-1 rounded-full bg-[#3D322B] hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2] text-[11px] font-medium border border-[#C68E5C]/30 flex items-center gap-1.5 transition-colors"
                >
                  {isAudioPlaying ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                      <span>Mute Fireside Ambiance</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-stone-400" />
                      <span>Play Fireside Ambiance</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Info Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-3xl bg-[#2D241E] text-[#F9F7F2] border border-[#C68E5C]/30 shadow-2xl space-y-6"
              >
                {/* Zone Image Preview */}
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <img
                    src={activeHotspot.image}
                    alt={activeHotspot.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2D241E]/90 text-[#C68E5C] text-xs font-semibold uppercase tracking-wider border border-[#C68E5C]/30 flex items-center gap-1.5">
                    {activeHotspot.icon}
                    <span>{activeHotspot.subtitle}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#F9F7F2] mb-2">
                    {activeHotspot.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F9F7F2]/80 leading-relaxed font-light">
                    {activeHotspot.description}
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C68E5C] font-semibold">
                    Zone Highlights
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeHotspot.features.map((feat) => (
                      <span
                        key={feat}
                        className="px-3 py-1 rounded-full bg-[#3D322B] border border-[#C68E5C]/20 text-xs text-[#F9F7F2]/90 font-light"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Navigation Hotspot Quick Selector */}
                <div className="pt-4 border-t border-[#C68E5C]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#F9F7F2]/60 font-light">Explore other zones:</span>
                  <div className="flex gap-1.5">
                    {TOUR_HOTSPOTS.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setActiveHotspot(h)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border text-xs font-semibold transition-all ${
                          activeHotspot.id === h.id
                            ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300'
                            : 'bg-[#3D322B] text-[#F9F7F2]/70 border-[#C68E5C]/20 hover:text-[#C68E5C]'
                        }`}
                        title={h.name}
                      >
                        {h.id === 'fireplace' && '1'}
                        {h.id === 'cezve_bar' && '2'}
                        {h.id === 'bakery_case' && '3'}
                        {h.id === 'sunlit_seating' && '4'}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
