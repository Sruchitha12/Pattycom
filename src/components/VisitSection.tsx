import React, { useState } from 'react';
import { CAFE_INFO } from '../data/cafeData';
import { useTheme } from '../context/ThemeContext';
import { MapPin, Clock, Phone, Navigation, Check, Calendar, Sparkles, Copy, Car, Bus } from 'lucide-react';

interface VisitSectionProps {
  onOpenReservationModal: () => void;
}

export const VisitSection: React.FC<VisitSectionProps> = ({ onOpenReservationModal }) => {
  const { theme } = useTheme();
  const isNight = theme === 'night';
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CAFE_INFO.address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <section id="visit" className={`py-20 sm:py-28 relative border-t border-[#C68E5C]/15 transition-colors duration-500 ${
      isNight ? 'bg-[#2D241E] text-[#F9F7F2]' : 'bg-[#FAF6F0] text-[#2D241E]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C68E5C]/15 border border-[#C68E5C]/30 text-[#C68E5C] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>North York Destination</span>
          </div>

          <h2 className={`font-serif text-3xl sm:text-5xl font-normal tracking-tight mb-4 ${
            isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
          }`}>
            Plan Your Visit To Pattycom
          </h2>
          <p className={`text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed ${
            isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'
          }`}>
            Conveniently situated on Keele Street in North York, with dedicated free plaza parking, high-speed Wi-Fi, and a cozy fireside lounge.
          </p>
        </div>

        {/* Visit Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column: Address, Hours & Contact */}
          <div className={`lg:col-span-5 p-8 rounded-3xl border flex flex-col justify-between shadow-2xl ${
            isNight ? 'bg-[#3D322B] border-[#C68E5C]/30 text-[#F9F7F2]' : 'bg-[#EFE5D3] border-[#C68E5C]/30 text-[#2D241E]'
          }`}>
            <div className="space-y-8">
              
              {/* Address Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C68E5C]/20 border border-[#C68E5C]/30 flex items-center justify-center text-[#C68E5C] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-serif text-lg font-normal mb-1 ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Location Address
                  </h3>
                  <p className={`text-xs sm:text-sm font-light leading-relaxed ${isNight ? 'text-[#F9F7F2]/80' : 'text-[#2D241E]/80'}`}>
                    {CAFE_INFO.address}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <a
                      href={CAFE_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#C68E5C] font-semibold hover:underline"
                    >
                      <Navigation className="w-3.5 h-3.5" /> Directions
                    </a>

                    <button
                      onClick={handleCopyAddress}
                      className={`inline-flex items-center gap-1 text-xs hover:text-[#C68E5C] ${
                        isNight ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'
                      }`}
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedAddress ? 'Copied!' : 'Copy Address'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Operating Hours Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C68E5C]/20 border border-[#C68E5C]/30 flex items-center justify-center text-[#C68E5C] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-serif text-lg font-normal ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                      Business Hours
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> Open Now
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm font-medium ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    {CAFE_INFO.hours}
                  </p>
                  <p className={`text-[11px] mt-1 font-light ${isNight ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
                    Open 7 days a week for breakfast, sand coffee, bakery & late night desserts.
                  </p>
                </div>
              </div>

              {/* Transit & Parking Details */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className={`p-3 rounded-2xl border ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20 text-[#F9F7F2]' : 'bg-[#FAF6F0] border-[#C68E5C]/30 text-[#2D241E]'
                }`}>
                  <Car className="w-4 h-4 text-[#C68E5C] mb-1" />
                  <span className="font-semibold block">Free Parking</span>
                  <span className={`text-[10px] font-light ${isNight ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
                    Dedicated plaza parking lot
                  </span>
                </div>

                <div className={`p-3 rounded-2xl border ${
                  isNight ? 'bg-[#2D241E] border-[#C68E5C]/20 text-[#F9F7F2]' : 'bg-[#FAF6F0] border-[#C68E5C]/30 text-[#2D241E]'
                }`}>
                  <Bus className="w-4 h-4 text-[#C68E5C] mb-1" />
                  <span className="font-semibold block">TTC Transit</span>
                  <span className={`text-[10px] font-light ${isNight ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
                    Keele bus stop directly outside
                  </span>
                </div>
              </div>

              {/* Contact Card */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C68E5C]/20 border border-[#C68E5C]/30 flex items-center justify-center text-[#C68E5C] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-serif text-lg font-normal mb-1 ${isNight ? 'text-[#F9F7F2]' : 'text-[#2D241E]'}`}>
                    Contact Phone
                  </h3>
                  <a
                    href={`tel:${CAFE_INFO.phone}`}
                    className="text-xs sm:text-sm text-[#C68E5C] font-semibold hover:underline"
                  >
                    {CAFE_INFO.phone}
                  </a>
                  <p className={`text-[11px] mt-1 font-light ${isNight ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
                    Call for takeaway orders or special group arrangements.
                  </p>
                </div>
              </div>

            </div>

            {/* Reservation / Inquire CTA Button */}
            <div className="pt-8 mt-8 border-t border-[#C68E5C]/20">
              <button
                onClick={onOpenReservationModal}
                className="w-full py-4 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table / Plan Visit</span>
              </button>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 bg-[#2D241E] rounded-3xl overflow-hidden border border-[#C68E5C]/30 h-80 lg:h-auto min-h-[420px] relative shadow-2xl">
            <iframe
              title="Pattycom Cafe Location Map"
              src={CAFE_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[420px] border-0 filter contrast-105"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

        {/* Cafe Amenities Banner */}
        <div className={`p-8 rounded-3xl border shadow-lg ${
          isNight ? 'bg-[#3D322B] border-[#C68E5C]/20 text-[#F9F7F2]' : 'bg-[#EFE5D3] border-[#C68E5C]/30 text-[#2D241E]'
        }`}>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C68E5C] mb-4 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Cafe Amenities & Facilities
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            {CAFE_INFO.amenities.map((amenity) => (
              <div key={amenity} className={`flex items-center gap-2 py-2.5 px-3.5 rounded-full border ${
                isNight ? 'bg-[#2D241E] border-[#C68E5C]/20' : 'bg-[#FAF6F0] border-[#C68E5C]/30'
              }`}>
                <Check className="w-4 h-4 text-[#C68E5C] shrink-0" />
                <span className="font-light">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
