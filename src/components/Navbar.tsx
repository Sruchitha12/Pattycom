import React, { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X, Calendar, ShoppingBag, MapPin, Phone, Sun, Moon, Heart } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface NavbarProps {
  tastingCount: number;
  favoriteCount: number;
  onOpenTastingDrawer: () => void;
  onOpenReservationModal: () => void;
  theme: 'bright' | 'night';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  tastingCount,
  favoriteCount,
  onOpenTastingDrawer,
  onOpenReservationModal,
  theme,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu & Cravings', href: '#menu' },
    { name: 'Virtual Tour', href: '#tour' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Visit Us', href: '#visit' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? theme === 'night'
              ? 'bg-[#1A130E]/95 backdrop-blur-md shadow-2xl py-3 border-b border-[#C68E5C]/20'
              : 'bg-[#F9F7F2]/95 backdrop-blur-md shadow-xl py-3 border-b border-[#C68E5C]/30 text-[#2D241E]'
            : 'bg-gradient-to-b from-[#2D241E]/90 via-[#2D241E]/50 to-transparent py-5 text-[#F9F7F2]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-[#C68E5C] flex items-center justify-center text-[#2D241E] shadow-sm group-hover:scale-105 transition-transform">
                <Coffee className="w-5 h-5 text-[#2D241E]" />
              </div>
              <div className="flex flex-col">
                <span className={`font-serif text-xl sm:text-2xl font-normal tracking-tight transition-colors ${
                  isScrolled && theme === 'bright' ? 'text-[#2D241E]' : 'text-[#F9F7F2]'
                }`}>
                  Pattycom
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C68E5C] font-semibold -mt-1">
                  Cafe & Bakery
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-xs uppercase tracking-widest font-medium transition-colors relative group ${
                    isScrolled && theme === 'bright'
                      ? 'text-[#2D241E]/80 hover:text-[#C68E5C]'
                      : 'text-[#F9F7F2]/80 hover:text-[#C68E5C]'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 w-0 h-[1.5px] bg-[#C68E5C] transition-all duration-300 group-hover:w-full group-hover:left-0" />
                </a>
              ))}
            </nav>

            {/* Actions & Theme Switcher */}
            <div className="hidden sm:flex items-center gap-2.5">
              
              {/* Theme Switcher Button */}
              <button
                onClick={onToggleTheme}
                className={`p-2.5 rounded-full border transition-all flex items-center gap-1.5 text-xs font-medium ${
                  theme === 'night'
                    ? 'bg-[#271C15] text-amber-300 border-[#C68E5C]/30 hover:border-[#C68E5C]'
                    : 'bg-[#E8E2D6] text-[#2D241E] border-[#C68E5C]/40 hover:bg-[#d8d1c3]'
                }`}
                title={theme === 'night' ? 'Switch to ☀️ Bright Cafe Mode' : 'Switch to 🌙 Night Cafe Mode'}
                aria-label="Toggle Theme Mode"
              >
                {theme === 'night' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-300" />
                    <span className="text-[10px] uppercase font-bold tracking-wider">Bright</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#2D241E]" />
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#2D241E]">Night</span>
                  </>
                )}
              </button>

              {/* Favorites Count Indicator */}
              {favoriteCount > 0 && (
                <a
                  href="#menu"
                  onClick={(e) => handleNavClick(e, '#menu')}
                  className="p-2.5 rounded-full bg-[#3D322B] text-red-400 border border-red-400/30 hover:border-red-400 transition-all flex items-center gap-1"
                  title={`${favoriteCount} Favorite Items`}
                >
                  <Heart className="w-4 h-4 fill-red-400 text-red-400" />
                  <span className="text-xs font-bold text-white">{favoriteCount}</span>
                </a>
              )}

              {/* Tasting Plan Tray Button */}
              <button
                onClick={onOpenTastingDrawer}
                className="relative p-2.5 rounded-full bg-[#3D322B] text-[#F9F7F2] border border-[#C68E5C]/30 hover:border-[#C68E5C] hover:text-[#C68E5C] transition-all focus:outline-none shadow-sm"
                title="View Tasting Plan Tray"
                aria-label="View Tasting Plan"
              >
                <ShoppingBag className="w-4 h-4" />
                {tastingCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C68E5C] text-[#2D241E] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                    {tastingCount}
                  </span>
                )}
              </button>

              {/* Reserve Table Button */}
              <button
                onClick={onOpenReservationModal}
                className="px-5 py-2.5 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-medium text-[11px] uppercase tracking-[0.2em] transition-all shadow-md flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Visit / Reserve</span>
              </button>
            </div>

            {/* Mobile Actions & Menu Toggle */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-full bg-[#3D322B] text-amber-300 border border-[#C68E5C]/30"
                aria-label="Toggle Theme"
              >
                {theme === 'night' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-white" />}
              </button>

              <button
                onClick={onOpenTastingDrawer}
                className="relative p-2 rounded-full bg-[#3D322B] text-[#F9F7F2] border border-[#C68E5C]/30"
                aria-label="Tasting Plan"
              >
                <ShoppingBag className="w-4 h-4" />
                {tastingCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C68E5C] text-[#2D241E] text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {tastingCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-full bg-[#3D322B] text-[#F9F7F2] hover:text-[#C68E5C] focus:outline-none border border-[#C68E5C]/30"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#1A130E]/95 backdrop-blur-2xl flex flex-col pt-24 px-6 pb-8 lg:hidden transition-all duration-300">
          <div className="flex flex-col space-y-3 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-serif text-[#F9F7F2] hover:text-[#C68E5C] transition-colors py-2 border-b border-[#C68E5C]/20"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservationModal();
              }}
              className="w-full py-3.5 rounded-full bg-[#C68E5C] text-[#2D241E] font-medium text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve Table / Plan Visit</span>
            </button>

            <div className="pt-4 border-t border-[#C68E5C]/20 text-xs text-[#F9F7F2]/70 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C68E5C]" />
                <span>2737 Keele St Unit: 31, North York, ON</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C68E5C]" />
                <span>{CAFE_INFO.phone}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
