import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { GalleryItem } from '../types';
import { useTheme } from '../context/ThemeContext';
import { ZoomIn, X, Instagram, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const GallerySection: React.FC = () => {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Moments' },
    { id: 'ambiance', label: 'Fireside Ambiance' },
    { id: 'coffee', label: 'Coffee & Çay' },
    { id: 'desserts', label: 'Cold Baklava & Sweets' },
    { id: 'savory', label: 'Toasted Paninis' }
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  return (
    <section id="gallery" className={`py-20 sm:py-28 relative border-t border-[#C68E5C]/15 transition-colors duration-500 ${
      isNight ? 'bg-[#2D241E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C68E5C]/15 border border-[#C68E5C]/30 text-[#C68E5C] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            <Instagram className="w-3.5 h-3.5" />
            <span>@pattycomcafe</span>
          </div>
          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            Social Media Gallery & Moments
          </h2>
          <p className={`text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            Snapshots of our cozy fireside lounge, copper cezve coffee brewing, and freshly baked artisan desserts.
          </p>
        </motion.div>

        {/* Filter Tabs & Instagram Follow Banner */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 p-4 rounded-2xl border shadow-md ${
          isNight ? 'bg-[#3D322B] border-[#C68E5C]/20' : 'bg-[#EFE5D3] border-[#C68E5C]/30'
        }`}>
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.15em] transition-all min-h-[44px] flex items-center justify-center ${
                  activeFilter === tab.id
                    ? 'bg-[#C68E5C] text-[#2D241E] font-bold shadow-md scale-105'
                    : isNight
                      ? 'bg-[#2D241E] text-[#F9F7F2]/80 hover:text-[#F9F7F2] border border-[#C68E5C]/20'
                      : 'bg-[#FAF6F0] text-[#2D241E]/80 hover:text-[#2D241E] border border-[#C68E5C]/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#C68E5C] font-semibold hover:underline shrink-0 min-h-[44px] px-2"
          >
            <span>Follow Us on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedImage(item)}
                className={`group relative rounded-3xl overflow-hidden border cursor-pointer shadow-lg transition-all duration-300 hover:border-[#C68E5C] ${
                  isNight ? 'bg-[#3D322B] border-[#C68E5C]/20' : 'bg-[#FFFFFF] border-[#C68E5C]/30'
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-[#F9F7F2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-[#C68E5C]" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-[#F9F7F2]">
                    <h3 className="font-serif text-lg font-normal mb-1">{item.title}</h3>
                    <p className="text-xs text-[#F9F7F2]/80 font-light line-clamp-1">{item.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className={`relative max-w-3xl w-full rounded-3xl overflow-hidden border shadow-2xl ${
                isNight ? 'bg-[#2D241E] border-[#C68E5C]/40 text-[#F9F7F2]' : 'bg-[#FAF6F0] border-[#C68E5C]/40 text-[#2D241E]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-[#F9F7F2] hover:text-[#C68E5C] transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-80 sm:h-96 relative">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-normal mb-2">{selectedImage.title}</h3>
                <p className="text-sm font-light opacity-80 leading-relaxed">{selectedImage.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
