import React, { useState, useMemo } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/cafeData';
import { useTheme } from '../context/ThemeContext';
import { Search, Plus, Check, Star, Filter, Info, Eye, Heart, Sparkles, Coffee, Utensils, Moon, Zap, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  onAddToTasting: (item: MenuItem) => void;
  addedItemIds: string[];
  favoriteItemIds: string[];
  onToggleFavorite: (itemId: string) => void;
  onSelectItemDetail: (item: MenuItem) => void;
  initialCravingTag?: string | null;
}

interface CravingOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  filterFn: (item: MenuItem) => boolean;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToTasting,
  addedItemIds,
  favoriteItemIds,
  onToggleFavorite,
  onSelectItemDetail,
  initialCravingTag
}) => {
  const { theme } = useTheme();
  const isNight = theme === 'night';

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeCraving, setActiveCraving] = useState<string | null>(initialCravingTag || null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee_tea', label: 'Coffee & Tea' },
    { id: 'desserts', label: 'Handcrafted Bakery' },
    { id: 'savory', label: 'Savory & Lunch' },
    { id: 'favorites', label: `My Favorites (${favoriteItemIds.length})` }
  ];

  const CRAVING_OPTIONS: CravingOption[] = [
    {
      id: 'coffee',
      label: '☕ Need a Coffee Break',
      icon: <Coffee className="w-3.5 h-3.5" />,
      filterFn: (item) => item.category === 'coffee_tea'
    },
    {
      id: 'sweet',
      label: '🍰 Feeling Sweet',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      filterFn: (item) => item.category === 'desserts'
    },
    {
      id: 'spicy',
      label: '🌶 Want Something Spicy / Savory',
      icon: <Utensils className="w-3.5 h-3.5" />,
      filterFn: (item) => item.category === 'savory'
    },
    {
      id: 'refreshing',
      label: '🌿 Looking for Something Refreshing',
      icon: <Sparkles className="w-3.5 h-3.5 text-emerald-400" />,
      filterFn: (item) => item.tags?.some(t => ['Tea', 'Cold', 'Gluten-Friendly'].includes(t)) || item.id === 'm2'
    },
    {
      id: 'energy',
      label: '⚡ Need an Energy Boost',
      icon: <Zap className="w-3.5 h-3.5 text-amber-400" />,
      filterFn: (item) => item.category === 'coffee_tea' || item.id === 'm13' || item.id === 'm14'
    },
    {
      id: 'latenight',
      label: '🌙 Late Night Coffee & Dessert',
      icon: <Moon className="w-3.5 h-3.5 text-indigo-300" />,
      filterFn: (item) => item.popular || item.category === 'desserts' || item.id === 'm1'
    }
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Favorites filter
      if (activeCategory === 'favorites') {
        if (!favoriteItemIds.includes(item.id)) return false;
      } else if (activeCategory !== 'all') {
        if (item.category !== activeCategory) return false;
      }

      // Craving filter
      if (activeCraving) {
        const option = CRAVING_OPTIONS.find((c) => c.id === activeCraving);
        if (option && !option.filterFn(item)) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchCat = item.categoryLabel.toLowerCase().includes(query);
        const matchTag = item.tags?.some((t) => t.toLowerCase().includes(query));
        if (!matchName && !matchDesc && !matchCat && !matchTag) return false;
      }

      // Tag filter
      if (selectedTag === 'popular' && !item.popular) return false;
      if (selectedTag === 'vegetarian' && (!item.dietary?.includes('Vegetarian'))) return false;

      return true;
    });
  }, [activeCategory, activeCraving, searchQuery, selectedTag, favoriteItemIds]);

  return (
    <section id="menu" className={`py-20 sm:py-28 relative overflow-hidden transition-colors duration-500 ${
      isNight ? 'bg-[#2D241E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C68E5C]/15 border border-[#C68E5C]/30 text-[#C68E5C] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Culinary Selection</span>
          </div>
          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            Signature Menu & Discovery
          </h2>
          <p className={`text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            Authentic Turkish coffee, daily handcrafted pastries, cold baklava, and hot pressed paninis.
          </p>
        </div>

        {/* "Find Your Perfect Bite" Craving Discovery Section */}
        <div className={`p-6 sm:p-8 rounded-3xl border border-[#C68E5C]/30 shadow-2xl mb-12 space-y-6 ${
          isNight ? 'bg-[#3D322B] text-[#F9F7F2]' : 'bg-[#EFE5D3] text-[#2D241E]'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#C68E5C]/20">
            <div>
              <h3 className={`font-serif text-xl sm:text-2xl font-normal flex items-center gap-2 ${
                isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
              }`}>
                <span>Find Your Perfect Bite</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C68E5C] text-[#2D241E] font-sans font-bold uppercase tracking-widest">
                  Smart Discovery
                </span>
              </h3>
              <p className={`text-xs font-light mt-1 ${
                isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'
              }`}>
                Select your mood or craving to see instant tailored recommendations:
              </p>
            </div>

            {activeCraving && (
              <button
                onClick={() => setActiveCraving(null)}
                className="text-xs text-[#C68E5C] hover:underline font-medium flex items-center gap-1"
              >
                <span>Clear Craving Filter</span>
              </button>
            )}
          </div>

          {/* Craving Buttons Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CRAVING_OPTIONS.map((craving) => {
              const isSelected = activeCraving === craving.id;

              return (
                <button
                  key={craving.id}
                  onClick={() => {
                    setActiveCraving(isSelected ? null : craving.id);
                  }}
                  className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 shadow-lg scale-105 font-medium'
                      : isNight
                        ? 'bg-[#2D241E] text-[#F9F7F2] border-[#C68E5C]/20 hover:border-[#C68E5C]'
                        : 'bg-[#FAF6F0] text-[#2D241E] border-[#C68E5C]/30 hover:border-[#C68E5C]'
                  }`}
                >
                  <span className="text-xs font-serif leading-tight font-normal mb-2">
                    {craving.label}
                  </span>
                  <span className={`text-[10px] font-sans uppercase tracking-wider font-semibold ${
                    isSelected ? 'text-[#2D241E]' : 'text-[#C68E5C]'
                  }`}>
                    {isSelected ? '✓ Filtered' : 'Select Mood'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filter Bar Controls */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-4 border-t border-[#C68E5C]/15">
            
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                  }}
                  className={`px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.15em] transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#C68E5C] text-[#2D241E] shadow-md'
                      : isNight
                        ? 'bg-[#2D241E] text-[#F9F7F2]/80 hover:text-[#F9F7F2] border border-[#C68E5C]/20'
                        : 'bg-[#FAF6F0] text-[#2D241E]/80 hover:text-[#2D241E] border border-[#C68E5C]/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C68E5C]" />
              <input
                type="text"
                placeholder="Search menu (e.g. Baklava, Panini, Tea)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full border rounded-full pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#C68E5C] transition-colors ${
                  isNight
                    ? 'bg-[#2D241E] border-[#C68E5C]/30 text-[#F9F7F2] placeholder-[#F9F7F2]/40'
                    : 'bg-[#FFFFFF] border-[#C68E5C]/40 text-[#2D241E] placeholder-[#2D241E]/50'
                }`}
              />
            </div>
          </div>

          {/* Tag Filters */}
          <div className={`flex items-center gap-2 text-xs overflow-x-auto ${
            isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'
          }`}>
            <span className="flex items-center gap-1 text-[#C68E5C] font-semibold text-[11px] uppercase tracking-wider mr-2 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Dietary Highlights:
            </span>
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1 rounded-full text-[11px] shrink-0 transition-colors ${
                selectedTag === 'all'
                  ? 'bg-[#C68E5C]/20 text-[#C68E5C] border border-[#C68E5C]/40 font-semibold'
                  : 'hover:text-[#C68E5C]'
              }`}
            >
              All Selections
            </button>
            <button
              onClick={() => setSelectedTag('popular')}
              className={`px-3 py-1 rounded-full text-[11px] shrink-0 transition-colors flex items-center gap-1 ${
                selectedTag === 'popular'
                  ? 'bg-[#C68E5C]/20 text-[#C68E5C] border border-[#C68E5C]/40 font-semibold'
                  : 'hover:text-[#C68E5C]'
              }`}
            >
              <Star className="w-3 h-3 text-[#C68E5C] fill-[#C68E5C]" /> Best Sellers
            </button>
            <button
              onClick={() => setSelectedTag('vegetarian')}
              className={`px-3 py-1 rounded-full text-[11px] shrink-0 transition-colors ${
                selectedTag === 'vegetarian'
                  ? 'bg-[#C68E5C]/20 text-[#C68E5C] border border-[#C68E5C]/40 font-semibold'
                  : 'hover:text-[#C68E5C]'
              }`}
            >
              Vegetarian Friendly
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className={`text-center py-16 rounded-3xl border p-8 ${
            isNight ? 'bg-[#3D322B]/50 border-[#C68E5C]/20' : 'bg-[#EFE5D3]/60 border-[#C68E5C]/30'
          }`}>
            <Info className="w-10 h-10 text-[#C68E5C] mx-auto mb-3" />
            <h3 className={`font-serif text-xl font-normal ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
              No matching menu items found
            </h3>
            <p className={`text-xs mt-1 font-light ${isNight ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
              Try resetting your search query or craving selection.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setActiveCraving(null);
                setSearchQuery('');
                setSelectedTag('all');
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#C68E5C] text-[#2D241E] text-xs font-semibold uppercase tracking-widest shadow-md hover:bg-[#b07b4c]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredItems.map((item) => {
                const isAdded = addedItemIds.includes(item.id);
                const isFav = favoriteItemIds.includes(item.id);

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`rounded-3xl overflow-hidden border hover:border-[#C68E5C] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col group relative ${
                      isNight ? 'bg-[#3D322B] border-[#C68E5C]/20' : 'bg-[#FFFFFF] border-[#C68E5C]/30 shadow-md'
                    }`}
                  >
                    {/* Card Image */}
                    <div className="relative h-52 overflow-hidden bg-[#2D241E]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                        {item.popular && (
                          <span className="px-2.5 py-1 rounded-full bg-[#C68E5C] text-[#2D241E] text-[10px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                            <Star className="w-3 h-3 fill-[#2D241E]" /> Best Seller
                          </span>
                        )}
                        {item.dietary?.map((d) => (
                          <span
                            key={d}
                            className="px-2.5 py-0.5 rounded-full bg-[#2D241E]/90 text-[#F9F7F2] text-[10px] border border-[#C68E5C]/30"
                          >
                            {d}
                          </span>
                        ))}
                      </div>

                      {/* Favorite Button */}
                      <button
                        onClick={() => onToggleFavorite(item.id)}
                        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
                          isFav
                            ? 'bg-red-500/20 text-red-500 border border-red-500/40 shadow-md'
                            : 'bg-[#2D241E]/80 text-[#F9F7F2]/70 hover:text-red-400 border border-[#C68E5C]/30'
                        }`}
                        aria-label="Favorite item"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>

                      {/* Price Badge */}
                      <div className="absolute bottom-3 right-3 bg-[#2D241E]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C68E5C]/30 z-10">
                        <span className="font-serif text-sm font-semibold text-[#C68E5C]">
                          {item.price}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#C68E5C] font-semibold mb-1">
                          {item.categoryLabel}
                        </div>
                        <h3
                          onClick={() => onSelectItemDetail(item)}
                          className={`font-serif text-lg font-normal mb-1.5 group-hover:text-[#C68E5C] cursor-pointer transition-colors ${
                            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
                          }`}
                        >
                          {item.name}
                        </h3>
                        <p className={`text-xs line-clamp-2 leading-relaxed font-light ${
                          isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'
                        }`}>
                          {item.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[9px] px-2 py-0.5 rounded-full font-light ${
                              isNight ? 'bg-[#2D241E] text-[#F9F7F2]/60' : 'bg-[#EFE5D3] text-[#2D241E]/70'
                            }`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Footer */}
                      <div className="pt-3 border-t border-[#C68E5C]/15 flex items-center justify-between gap-2">
                        <button
                          onClick={() => onSelectItemDetail(item)}
                          className={`text-xs flex items-center gap-1 font-light transition-colors ${
                            isNight ? 'text-[#F9F7F2]/60 hover:text-[#C68E5C]' : 'text-[#2D241E]/70 hover:text-[#C68E5C]'
                          }`}
                        >
                          <Eye className="w-3.5 h-3.5 text-[#C68E5C]" />
                          <span>Details</span>
                        </button>

                        <button
                          onClick={() => onAddToTasting(item)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm ${
                            isAdded
                              ? 'bg-emerald-800 text-emerald-100'
                              : 'bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>+ Tasting</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

      </div>
    </section>
  );
};
