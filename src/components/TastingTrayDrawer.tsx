import React from 'react';
import { OrderItem } from '../types';
import { X, ShoppingBag, Trash2, Calendar, Coffee, Plus, Minus } from 'lucide-react';

interface TastingTrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: OrderItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onOpenReservationModal: () => void;
}

export const TastingTrayDrawer: React.FC<TastingTrayDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenReservationModal
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2D241E]/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#2D241E] text-[#F9F7F2] h-full shadow-2xl border-l border-[#C68E5C]/20 flex flex-col justify-between p-6 overflow-y-auto">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#C68E5C]/20">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C68E5C] text-[#2D241E] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-normal text-[#F9F7F2]">My Visit Tasting Plan</h3>
                <p className="text-[10px] text-[#C68E5C] tracking-wider uppercase font-medium">Items you plan to try at Pattycom</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#F9F7F2]/60 hover:text-[#C68E5C] transition-colors"
              aria-label="Close Tasting Plan"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Item List */}
          <div className="py-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Coffee className="w-10 h-10 text-[#C68E5C]/60 mx-auto" />
                <p className="text-sm font-medium text-[#F9F7F2]">Your tasting tray is empty</p>
                <p className="text-xs text-[#F9F7F2]/60 max-w-xs mx-auto font-light">
                  Browse our menu and click "Add to Tasting Plan" to save items you want to savor on your visit!
                </p>
              </div>
            ) : (
              items.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#3D322B] border border-[#C68E5C]/20 flex items-center justify-between gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-normal text-[#F9F7F2] truncate">
                      {item.name}
                    </h4>
                    <span className="text-xs text-[#C68E5C] font-semibold">{item.price}</span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 bg-[#2D241E] px-2 py-1 rounded-full border border-[#C68E5C]/20">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="p-1 hover:text-[#C68E5C] text-[#F9F7F2]/70"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="p-1 hover:text-[#C68E5C] text-[#F9F7F2]/70"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 text-red-400/70 hover:text-red-400 transition-colors"
                    title="Remove item"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="pt-4 border-t border-[#C68E5C]/20 space-y-3">
            <div className="p-3.5 rounded-2xl bg-[#3D322B] border border-[#C68E5C]/20 text-xs text-[#F9F7F2]/80 space-y-1">
              <div className="flex justify-between font-medium">
                <span>Selected Tasting Items:</span>
                <span className="text-[#C68E5C]">{items.reduce((acc, i) => acc + i.quantity, 0)} items</span>
              </div>
              <p className="text-[10px] text-[#F9F7F2]/50 font-light">
                Show this saved tasting tray to your server when you arrive at Pattycom Cafe & Bakery!
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenReservationModal();
              }}
              className="w-full py-3.5 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] font-medium text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table for Tasting Plan</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
