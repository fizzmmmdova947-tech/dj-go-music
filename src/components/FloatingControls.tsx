import React, { useState, useEffect } from 'react';
import { MessageCircle, Instagram, ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

export const FloatingControls: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-3">
      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white hover:text-[#00f0ff] hover:border-[#00f0ff] hover:scale-110 shadow-lg transition-all duration-300"
          title="Yuxarı Qayıt"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Instagram Button */}
      <a
        href={CONTACT_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3.5 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#ff0055] text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:scale-110 transition-transform duration-300 hidden sm:flex items-center justify-center"
        title="Instagram-da İzlə"
      >
        <Instagram className="w-5 h-5" />
      </a>

      {/* Sticky Glowing WhatsApp Floating Button */}
      <a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group p-4 rounded-full bg-emerald-500 text-black shadow-[0_0_30px_rgba(16,185,129,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
        title="WhatsApp-da Yazın"
      >
        <span className="absolute -inset-1 bg-emerald-400 rounded-full blur-md opacity-70 animate-pulse group-hover:opacity-100 transition-opacity" />
        <MessageCircle className="w-6 h-6 fill-black relative z-10" />
      </a>
    </div>
  );
};
