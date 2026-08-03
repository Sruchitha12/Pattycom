import React, { useState, useEffect } from 'react';
import { MenuItem, OrderItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { VirtualTourSection } from './components/VirtualTourSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { VisitSection } from './components/VisitSection';
import { ReservationModal } from './components/ReservationModal';
import { TastingTrayDrawer } from './components/TastingTrayDrawer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { Footer } from './components/Footer';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Check, Heart } from 'lucide-react';

function CafeApp() {
  const { theme, toggleTheme } = useTheme();
  const [tastingItems, setTastingItems] = useState<OrderItem[]>([]);
  const [favoriteItemIds, setFavoriteItemIds] = useState<string[]>(['m1', 'm2']); // Default favorites: Cold Baklava & Sand Coffee
  const [isTastingDrawerOpen, setIsTastingDrawerOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [selectedItemDetail, setSelectedItemDetail] = useState<MenuItem | null>(null);
  const [selectedCravingTag, setSelectedCravingTag] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleAddToTasting = (item: MenuItem) => {
    setTastingItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`Added "${item.name}" to Tasting Plan!`);
  };

  const handleToggleFavorite = (itemId: string) => {
    setFavoriteItemIds((prev) => {
      const isFav = prev.includes(itemId);
      if (isFav) {
        showToast('Item removed from your favorites.');
        return prev.filter((id) => id !== itemId);
      } else {
        showToast('Saved to your favorites!');
        return [...prev, itemId];
      }
    });
  };

  const handleSelectCravingShortcut = (tag: string) => {
    setSelectedCravingTag(tag);
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setTastingItems((prev) => {
      return prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as OrderItem[];
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setTastingItems((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const addedItemIds = tastingItems.map((i) => i.item.id);
  const totalTastingCount = tastingItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-500 ${
      theme === 'night'
        ? 'bg-[#1A130E] text-[#F9F7F2]'
        : 'bg-[#F9F7F2] text-[#2D241E]'
    }`}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#C68E5C] text-[#2D241E] px-5 py-3.5 rounded-2xl shadow-2xl font-semibold text-xs flex items-center gap-2.5 animate-bounce border border-amber-200">
          <Check className="w-4 h-4 text-[#2D241E]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Navbar
        tastingCount={totalTastingCount}
        favoriteCount={favoriteItemIds.length}
        onOpenTastingDrawer={() => setIsTastingDrawerOpen(true)}
        onOpenReservationModal={() => setIsReservationModalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Hero Section */}
      <Hero
        onExploreMenu={() => {
          document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onVisitUs={() => {
          document.querySelector('#visit')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onSelectCraving={handleSelectCravingShortcut}
      />

      {/* About Section */}
      <AboutSection />

      {/* Interactive Signature Menu */}
      <MenuSection
        onAddToTasting={handleAddToTasting}
        addedItemIds={addedItemIds}
        favoriteItemIds={favoriteItemIds}
        onToggleFavorite={handleToggleFavorite}
        onSelectItemDetail={(item) => setSelectedItemDetail(item)}
        initialCravingTag={selectedCravingTag}
      />

      {/* Interactive Virtual Cafe Tour */}
      <VirtualTourSection isNightMode={theme === 'night'} />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Gallery */}
      <GallerySection />

      {/* Customer Reviews & Ratings */}
      <ReviewsSection />

      {/* Visit & Map Location */}
      <VisitSection
        onOpenReservationModal={() => setIsReservationModalOpen(true)}
      />

      {/* Footer */}
      <Footer />

      {/* AI Assistant Floating Widget */}
      <AiAssistantWidget
        onAddToTasting={handleAddToTasting}
        addedItemIds={addedItemIds}
        favoriteItemIds={favoriteItemIds}
        onToggleFavorite={handleToggleFavorite}
        onSelectItemDetail={(item) => setSelectedItemDetail(item)}
        isNightMode={theme === 'night'}
      />

      {/* Modals & Drawers */}
      <ReservationModal
        isOpen={isReservationModalOpen}
        onClose={() => setIsReservationModalOpen(false)}
      />

      <TastingTrayDrawer
        isOpen={isTastingDrawerOpen}
        onClose={() => setIsTastingDrawerOpen(false)}
        items={tastingItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenReservationModal={() => setIsReservationModalOpen(true)}
      />

      <ItemDetailModal
        item={selectedItemDetail}
        onClose={() => setSelectedItemDetail(null)}
        onAddToTasting={handleAddToTasting}
        isAdded={selectedItemDetail ? addedItemIds.includes(selectedItemDetail.id) : false}
      />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CafeApp />
    </ThemeProvider>
  );
}
