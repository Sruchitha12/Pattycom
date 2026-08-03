import React from 'react';
import { MenuItem } from '../types';
import { X, Plus, Check, Star, Coffee } from 'lucide-react';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToTasting: (item: MenuItem) => void;
  isAdded: boolean;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  onClose,
  onAddToTasting,
  isAdded
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2D241E]/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-2xl w-full bg-[#2D241E] rounded-3xl overflow-hidden border border-[#C68E5C]/30 shadow-2xl text-[#F9F7F2]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#2D241E]/80 text-[#F9F7F2] hover:text-[#C68E5C] flex items-center justify-center transition-colors"
          aria-label="Close detail modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col sm:flex-row">
          
          {/* Image */}
          <div className="sm:w-1/2 h-64 sm:h-auto relative bg-[#2D241E]">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {item.popular && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#C68E5C] text-[#2D241E] text-[10px] font-semibold uppercase tracking-[0.2em] flex items-center gap-1 shadow-md">
                <Star className="w-3 h-3 fill-[#2D241E]" /> Best Seller
              </span>
            )}
          </div>

          {/* Details */}
          <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#C68E5C] font-semibold mb-1">
                {item.categoryLabel}
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#F9F7F2] mb-2">
                {item.name}
              </h3>
              <div className="text-xl font-normal font-serif text-[#C68E5C] mb-4">
                {item.price}
              </div>
              <p className="text-xs sm:text-sm text-[#F9F7F2]/80 leading-relaxed font-light mb-4">
                {item.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#3D322B] border border-[#C68E5C]/20 text-[10px] text-[#F9F7F2]/70 font-light"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-4 border-t border-[#C68E5C]/20">
              <button
                onClick={() => onAddToTasting(item)}
                className={`w-full py-3.5 rounded-full font-medium text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all ${
                  isAdded
                    ? 'bg-[#3D322B] text-[#C68E5C] border border-[#C68E5C]/40'
                    : 'bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] shadow-md'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Your Tasting Plan</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Visit Tasting Plan</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
