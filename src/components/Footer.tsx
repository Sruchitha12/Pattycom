import React from 'react';
import { Coffee, MapPin, Phone, Clock, ArrowUp, Flame } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2D241E] text-[#F9F7F2] pt-16 pb-12 border-t border-[#C68E5C]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C68E5C]/15">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C68E5C] flex items-center justify-center text-[#2D241E]">
                <Coffee className="w-5 h-5 text-[#2D241E]" />
              </div>
              <div>
                <span className="font-serif text-xl font-normal tracking-tight text-[#F9F7F2] block">
                  Pattycom
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C68E5C] font-semibold block -mt-1">
                  Cafe & Bakery
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F9F7F2]/70 font-light leading-relaxed">
              Authentic copper-cezve Turkish coffee, rustic teas, fresh Cold Baklava, Three Leches cakes, and toasted paninis served in a cozy fireside North York retreat.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#C68E5C]">
              <Flame className="w-4 h-4 text-[#C68E5C]" />
              <span className="tracking-wider uppercase text-[10px]">Indoor Fireplace Lounge</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C68E5C]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-[#F9F7F2]/70 font-light">
              <li>
                <a href="#home" className="hover:text-[#C68E5C] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C68E5C] transition-colors">About Us</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C68E5C] transition-colors">Signature Menu</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#C68E5C] transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C68E5C] transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C68E5C] transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#C68E5C] transition-colors">Visit & Location</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C68E5C]">
              Opening Hours
            </h4>
            <div className="text-xs text-[#F9F7F2]/80 space-y-2 font-light">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C68E5C] mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-[#F9F7F2]">Monday – Sunday</div>
                  <div>10:00 AM – 11:00 PM</div>
                </div>
              </div>
              <p className="text-[11px] text-[#F9F7F2]/50 pt-2 font-light">
                Dine-in, takeaway, and dessert catering inquiries welcome.
              </p>
            </div>
          </div>

          {/* Address & Contact */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C68E5C]">
              Contact Us
            </h4>
            <div className="text-xs text-[#F9F7F2]/80 space-y-2 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C68E5C] mt-0.5 shrink-0" />
                <span>{CAFE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C68E5C] shrink-0" />
                <a href={`tel:${CAFE_INFO.phone}`} className="hover:text-[#C68E5C] transition-colors font-medium">
                  {CAFE_INFO.phone}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F9F7F2]/50 font-light">
          <div>
            © {new Date().getFullYear()} Pattycom Cafe & Bakery. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[#C68E5C] hover:text-[#F9F7F2] transition-colors group"
          >
            <span className="uppercase tracking-widest text-[11px]">Back to top</span>
            <div className="w-7 h-7 rounded-full bg-[#3D322B] border border-[#C68E5C]/30 flex items-center justify-center group-hover:border-[#C68E5C]">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
