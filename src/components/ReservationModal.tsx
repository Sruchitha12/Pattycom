import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CheckCircle2, Coffee, Flame, Wifi, Sparkles, Download, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { ReservationFormData } from '../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    guests: 2,
    specialRequests: ''
  });

  const [seatingPref, setSeatingPref] = useState<'fireplace' | 'sand' | 'quiet' | 'sunlit'>('fireplace');
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = 'PTC-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(randomRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D241E]/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-xl w-full bg-[#2D241E] rounded-3xl overflow-hidden border border-[#C68E5C]/30 shadow-2xl p-6 sm:p-8 text-[#F9F7F2]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#F9F7F2]/60 hover:text-[#C68E5C] transition-colors"
          aria-label="Close reservation modal"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          /* Confirmation Voucher View */
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#C68E5C]/20 text-[#C68E5C] flex items-center justify-center mx-auto border border-[#C68E5C]/40">
              <CheckCircle2 className="w-10 h-10 text-[#C68E5C]" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-[#C68E5C] text-[#2D241E] text-[10px] font-bold uppercase tracking-widest">
                Voucher Generated
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F9F7F2] mt-2">
                Table Reservation Confirmed
              </h3>
              <p className="text-xs text-[#F9F7F2]/70 font-light mt-1">
                Ref Code: <span className="font-mono font-bold text-[#C68E5C]">{bookingRef}</span>
              </p>
            </div>

            {/* Voucher Card */}
            <div className="p-5 rounded-2xl bg-[#3D322B] border border-[#C68E5C]/30 text-xs space-y-3 text-left">
              <div className="flex justify-between border-b border-[#C68E5C]/15 pb-2">
                <span className="text-[#F9F7F2]/70 font-light">Guest Name</span>
                <span className="font-semibold text-[#F9F7F2]">{formData.name}</span>
              </div>

              <div className="flex justify-between border-b border-[#C68E5C]/15 pb-2">
                <span className="text-[#F9F7F2]/70 font-light">Date & Time</span>
                <span className="font-semibold text-[#C68E5C]">{formData.date} at {formData.time}</span>
              </div>

              <div className="flex justify-between border-b border-[#C68E5C]/15 pb-2">
                <span className="text-[#F9F7F2]/70 font-light">Party Size</span>
                <span className="font-semibold text-[#F9F7F2]">{formData.guests} Guest(s)</span>
              </div>

              <div className="flex justify-between pb-1">
                <span className="text-[#F9F7F2]/70 font-light">Seating Zone</span>
                <span className="font-semibold text-[#C68E5C] uppercase tracking-wider text-[10px]">
                  {seatingPref === 'fireplace' && '🔥 Fireside Lounge'}
                  {seatingPref === 'sand' && '☕ Sand Coffee Station'}
                  {seatingPref === 'quiet' && '💻 Wi-Fi Work Table'}
                  {seatingPref === 'sunlit' && '☀️ Sunlit Corner'}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={CAFE_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-full bg-[#3D322B] hover:bg-[#4A3D35] border border-[#C68E5C]/30 text-[#F9F7F2] font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[#C68E5C]" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={handleReset}
                className="flex-1 py-3 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-medium text-xs uppercase tracking-wider shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Reservation Form View */
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#C68E5C] text-[#2D241E] flex items-center justify-center">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#F9F7F2]">
                  Reserve / Plan Visit
                </h3>
                <p className="text-xs text-[#C68E5C] uppercase tracking-widest font-medium">
                  Pattycom Cafe & Bakery • North York
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Seating Preference Selector */}
              <div>
                <label className="block text-[#F9F7F2]/80 font-light mb-1.5">
                  Select Seating Preference:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSeatingPref('fireplace')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      seatingPref === 'fireplace'
                        ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 font-semibold'
                        : 'bg-[#3D322B] text-[#F9F7F2]/80 border-[#C68E5C]/20'
                    }`}
                  >
                    <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Fireside Lounge</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeatingPref('sand')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      seatingPref === 'sand'
                        ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 font-semibold'
                        : 'bg-[#3D322B] text-[#F9F7F2]/80 border-[#C68E5C]/20'
                    }`}
                  >
                    <Coffee className="w-4 h-4 text-[#C68E5C] shrink-0" />
                    <span>Sand Coffee Counter</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeatingPref('quiet')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      seatingPref === 'quiet'
                        ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 font-semibold'
                        : 'bg-[#3D322B] text-[#F9F7F2]/80 border-[#C68E5C]/20'
                    }`}
                  >
                    <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Quiet Work Table</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeatingPref('sunlit')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      seatingPref === 'sunlit'
                        ? 'bg-[#C68E5C] text-[#2D241E] border-amber-300 font-semibold'
                        : 'bg-[#3D322B] text-[#F9F7F2]/80 border-[#C68E5C]/20'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Sunlit Corner</span>
                  </button>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#F9F7F2]/80 font-light mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-3 text-[#F9F7F2] placeholder-[#F9F7F2]/30 focus:outline-none focus:border-[#C68E5C]"
                  />
                </div>

                <div>
                  <label className="block text-[#F9F7F2]/80 font-light mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (416) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-3 text-[#F9F7F2] placeholder-[#F9F7F2]/30 focus:outline-none focus:border-[#C68E5C]"
                  />
                </div>
              </div>

              {/* Date, Time & Guests */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#F9F7F2]/80 font-light mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#C68E5C]" /> Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-2.5 text-[#F9F7F2] focus:outline-none focus:border-[#C68E5C]"
                  />
                </div>

                <div>
                  <label className="block text-[#F9F7F2]/80 font-light mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#C68E5C]" /> Time
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-2.5 text-[#F9F7F2] focus:outline-none focus:border-[#C68E5C]"
                  >
                    <option value="10:30">10:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="18:00">06:00 PM</option>
                    <option value="20:00">08:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#F9F7F2]/80 font-light mb-1 flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#C68E5C]" /> Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                    className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-2.5 text-[#F9F7F2] focus:outline-none focus:border-[#C68E5C]"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={4}>3 - 4 Guests</option>
                    <option value={6}>5 + Guests</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-[#F9F7F2]/80 font-light mb-1">
                  Special Requests / Dietary Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Celebrating a birthday, gluten-friendly dessert needed..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-[#3D322B] border border-[#C68E5C]/30 rounded-xl p-3 text-[#F9F7F2] placeholder-[#F9F7F2]/30 focus:outline-none focus:border-[#C68E5C]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-medium text-xs uppercase tracking-[0.2em] transition-all shadow-md mt-2"
              >
                Confirm Table Request
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
