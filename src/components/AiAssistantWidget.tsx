import React, { useState, useRef, useEffect } from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/cafeData';
import { Sparkles, Bot, X, Send, Heart, ShoppingBag, ArrowRight, RefreshCw, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  recommendedItems?: MenuItem[];
  timestamp: string;
}

interface AiAssistantWidgetProps {
  onAddToTasting: (item: MenuItem) => void;
  addedItemIds?: string[];
  favoriteItemIds?: string[];
  onToggleFavorite?: (itemId: string) => void;
  onSelectItemDetail: (item: MenuItem) => void;
  isNightMode?: boolean;
}

const QUICK_PROMPTS = [
  "I want something sweet 🍰",
  "I need a strong coffee ☕",
  "I want a spicy savory lunch 🌶",
  "I want something refreshing 🌿",
  "I don't know what to eat 🤔",
  "Late night coffee & dessert 🌙"
];

export const AiAssistantWidget: React.FC<AiAssistantWidgetProps> = ({
  onAddToTasting,
  addedItemIds = [],
  favoriteItemIds = [],
  onToggleFavorite,
  onSelectItemDetail,
  isNightMode = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! Welcome to Pattycom Cafe & Bakery. I'm your AI Food Discovery Concierge. What are you craving today?",
      recommendedItems: [MENU_ITEMS[0], MENU_ITEMS[4], MENU_ITEMS[12]],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (promptText: string) => {
    if (!promptText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText })
      });

      const data = await response.json();

      let recItems: MenuItem[] = [];
      if (data.recommendedItemIds && Array.isArray(data.recommendedItemIds)) {
        recItems = MENU_ITEMS.filter((item) => data.recommendedItemIds.includes(item.id));
      }

      if (recItems.length === 0) {
        recItems = MENU_ITEMS.filter((i) => i.popular).slice(0, 3);
      }

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.text || "Here are some delightful selections prepared specially for you!",
        recommendedItems: recItems,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Assistant request error:", err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "Based on your craving, here are our guests' top favorites!",
        recommendedItems: [MENU_ITEMS[0], MENU_ITEMS[4], MENU_ITEMS[12]],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide shadow-xl border ${
              isNightMode
                ? 'bg-[#271C15] text-[#C68E5C] border-[#C68E5C]/30'
                : 'bg-[#2D241E] text-[#F9F7F2] border-[#C68E5C]/40'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C68E5C] animate-spin-slow" />
            <span>Need food ideas? Ask AI Concierge</span>
          </motion.div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`group relative p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center border ${
            isOpen
              ? 'bg-[#2D241E] text-[#F9F7F2] border-[#C68E5C]/40'
              : 'bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] border-amber-300/40 hover:scale-105'
          }`}
          aria-label="Open AI Food Assistant"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <div className="flex items-center gap-2 font-serif font-semibold text-sm px-1">
              <Bot className="w-6 h-6 animate-pulse" />
              <span className="hidden sm:inline font-sans text-xs uppercase tracking-widest font-bold">
                AI Discovery
              </span>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
          )}
        </button>
      </div>

      {/* Assistant Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[600px] h-[80vh] rounded-3xl shadow-2xl border flex flex-col overflow-hidden backdrop-blur-xl ${
              isNightMode
                ? 'bg-[#1A130E]/95 text-[#F9F7F2] border-[#C68E5C]/30'
                : 'bg-[#FAF6F0]/98 text-[#2D241E] border-[#C68E5C]/40 shadow-2xl'
            }`}
          >
            {/* Header */}
            <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
              isNightMode
                ? 'bg-[#2D241E]/80 border-[#C68E5C]/20 text-[#F9F7F2]'
                : 'bg-[#EFE5D3] border-[#C68E5C]/30 text-[#2D241E]'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C68E5C] text-[#2D241E] flex items-center justify-center shadow-md">
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className={`font-serif text-base font-normal tracking-wide ${
                      isNightMode ? 'text-[#F9F7F2]' : 'text-[#2D241E]'
                    }`}>
                      Pattycom AI Concierge
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C68E5C]/20 text-[#C68E5C] font-semibold border border-[#C68E5C]/30">
                      Gemini 3.6
                    </span>
                  </div>
                  <p className="text-[10px] text-[#C68E5C] uppercase tracking-wider font-light">
                    Instant Smart Food & Drink Recommendations
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className={`p-1.5 rounded-full transition-colors ${
                  isNightMode
                    ? 'hover:bg-white/10 text-[#F9F7F2]/70 hover:text-[#F9F7F2]'
                    : 'hover:bg-black/10 text-[#2D241E]/70 hover:text-[#2D241E]'
                }`}
                aria-label="Close Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-light">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div className={`flex items-center gap-1.5 mb-1 text-[10px] ${
                    isNightMode ? 'text-[#F9F7F2]/50' : 'text-[#2D241E]/50'
                  }`}>
                    <span>{msg.sender === 'user' ? 'You' : 'Pattycom Concierge'}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#C68E5C] text-[#2D241E] font-medium rounded-br-none shadow-md'
                        : isNightMode
                          ? 'bg-[#3D322B] text-[#F9F7F2] border border-[#C68E5C]/20 rounded-bl-none shadow-sm'
                          : 'bg-[#EFE5D3] text-[#2D241E] border border-[#C68E5C]/30 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Recommendation Cards */}
                  {msg.recommendedItems && msg.recommendedItems.length > 0 && (
                    <div className="mt-3 w-full space-y-2.5 pl-1">
                      <div className="text-[10px] uppercase tracking-widest text-[#C68E5C] font-semibold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Recommended Selections:
                      </div>

                      {msg.recommendedItems.map((item) => {
                        const isFav = favoriteItemIds.includes(item.id);
                        const isAdded = addedItemIds.includes(item.id);

                        return (
                          <div
                            key={item.id}
                            className={`p-3 rounded-2xl border transition-all flex items-center gap-3 shadow-md group ${
                              isNightMode
                                ? 'bg-[#3D322B]/90 border-[#C68E5C]/25 hover:border-[#C68E5C]'
                                : 'bg-[#FFFFFF] border-[#C68E5C]/30 hover:border-[#C68E5C]'
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 rounded-xl object-cover shrink-0 cursor-pointer group-hover:scale-105 transition-transform"
                              onClick={() => onSelectItemDetail && onSelectItemDetail(item)}
                            />

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h4
                                  onClick={() => onSelectItemDetail && onSelectItemDetail(item)}
                                  className={`font-serif text-sm font-normal cursor-pointer truncate ${
                                    isNightMode
                                      ? 'text-[#F9F7F2] hover:text-[#C68E5C]'
                                      : 'text-[#2D241E] hover:text-[#C68E5C]'
                                  }`}
                                >
                                  {item.name}
                                </h4>
                                {onToggleFavorite && (
                                  <button
                                    onClick={() => onToggleFavorite(item.id)}
                                    className="p-1 text-[#F9F7F2]/60 hover:text-red-400 transition-colors"
                                    aria-label="Toggle Favorite"
                                  >
                                    <Heart
                                      className={`w-3.5 h-3.5 ${
                                        isFav ? 'fill-red-500 text-red-500' : 'text-[#C68E5C]'
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              <div className="flex items-center gap-2 mt-0.5 text-xs">
                                <span className="font-semibold text-[#C68E5C]">{item.price}</span>
                                <span className={`text-[10px] ${isNightMode ? 'text-[#F9F7F2]/60' : 'text-[#2D241E]/60'}`}>
                                  • {item.categoryLabel}
                                </span>
                              </div>

                              <p className={`text-[10px] line-clamp-1 mt-0.5 font-light ${
                                isNightMode ? 'text-[#F9F7F2]/70' : 'text-[#2D241E]/70'
                              }`}>
                                {item.description}
                              </p>

                              <div className="flex items-center gap-2 mt-2">
                                {onAddToTasting && (
                                  <button
                                    onClick={() => onAddToTasting(item)}
                                    className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                                      isAdded
                                        ? 'bg-emerald-800/80 text-emerald-200'
                                        : 'bg-[#C68E5C] text-[#2D241E] hover:bg-[#b07b4c]'
                                    }`}
                                  >
                                    <ShoppingBag className="w-3 h-3" />
                                    <span>{isAdded ? 'In Plan' : '+ Tasting Plan'}</span>
                                  </button>
                                )}

                                <button
                                  onClick={() => onSelectItemDetail && onSelectItemDetail(item)}
                                  className="text-[10px] text-[#C68E5C] hover:underline flex items-center gap-0.5 font-medium"
                                >
                                  <span>Details</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-[#C68E5C] py-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Pattycom Concierge is curating your recommendations...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className={`p-3 border-t overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5 ${
              isNightMode ? 'border-[#C68E5C]/15 bg-[#3D322B]/50' : 'border-[#C68E5C]/20 bg-[#EFE5D3]/60'
            }`}>
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  className={`px-3 py-1.5 rounded-full border text-[11px] font-light transition-all shrink-0 ${
                    isNightMode
                      ? 'bg-[#2D241E] hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#F9F7F2]/80 border-[#C68E5C]/20'
                      : 'bg-[#FFFFFF] hover:bg-[#C68E5C] hover:text-[#2D241E] text-[#2D241E] border-[#C68E5C]/30'
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputPrompt);
              }}
              className={`p-3 border-t flex items-center gap-2 ${
                isNightMode
                  ? 'bg-[#2D241E] border-[#C68E5C]/20'
                  : 'bg-[#EFE5D3] border-[#C68E5C]/30'
              }`}
            >
              <input
                type="text"
                placeholder="Describe what you want (e.g. sweet cold baklava, espresso)..."
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                className={`flex-1 border rounded-full px-4 py-2.5 text-xs focus:outline-none focus:border-[#C68E5C] ${
                  isNightMode
                    ? 'bg-[#3D322B] border-[#C68E5C]/30 text-[#F9F7F2] placeholder-[#F9F7F2]/40'
                    : 'bg-[#FFFFFF] border-[#C68E5C]/40 text-[#2D241E] placeholder-[#2D241E]/50'
                }`}
              />

              <button
                type="submit"
                disabled={!inputPrompt.trim() || isLoading}
                className="w-9 h-9 rounded-full bg-[#C68E5C] hover:bg-[#b07b4c] text-[#2D241E] disabled:opacity-50 flex items-center justify-center transition-all shrink-0 shadow-md"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
