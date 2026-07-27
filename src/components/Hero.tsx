import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Instagram, Phone, Mail, MessageCircle, Calendar, ArrowDown } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

interface HeroProps {
  onBookClick: () => void;
  onPortfolioClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onPortfolioClick }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image / Club Lighting Atmosphere */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920&auto=format&fit=crop"
          alt="DJ Festival Mainstage"
          className="w-full h-full object-cover object-center scale-105 filter brightness-50 contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Dark transparent gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/75 to-[#07080d]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.15)_0,transparent_70%)]" />
      </div>

      {/* Floating Animated Neon Light Beams / Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#00f0ff]/20 rounded-full blur-[140px] pointer-events-none animate-float-glow" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-[#a855f7]/20 rounded-full blur-[160px] pointer-events-none animate-float-glow delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff0055]/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Animated Equalizer Visualizer Background behind Text */}
      <div className="absolute inset-x-0 bottom-12 z-0 flex justify-center items-end gap-1.5 md:gap-3 opacity-25 pointer-events-none h-40 px-4">
        {[20, 45, 80, 100, 65, 85, 40, 95, 70, 30, 85, 60, 90, 100, 40, 75, 55, 95, 80, 45, 65, 90, 35, 75, 80, 50, 95, 70].map((h, i) => (
          <div
            key={i}
            className="w-1.5 md:w-3 bg-gradient-to-t from-[#00f0ff] via-[#a855f7] to-[#ff0055] rounded-t-full eq-bar"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#00f0ff]/40 shadow-[0_0_20px_rgba(0,240,255,0.25)] mb-6"
        >
          <Sparkles className="w-4 h-4 text-[#00f0ff] animate-spin" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00f0ff]">
            Beynəlxalq Festival və Lüks Tədbir DJ-i
          </span>
        </motion.div>

        {/* Large DJ GO MUSIC Logo & Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center mb-4"
        >
          <img
            src="/logo-pdf.png"
            alt="DJ GO MUSIC Logo"
            className="h-32 sm:h-44 md:h-56 lg:h-64 w-auto object-contain filter drop-shadow-[0_0_30px_rgba(0,230,118,0.5)] mb-2"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-sm sm:text-lg md:text-xl font-bold tracking-wider text-gray-200 uppercase max-w-3xl mb-6 flex flex-wrap justify-center items-center gap-x-2 gap-y-1"
        >
          <span>Toylar</span>
          <span className="text-[#00f0ff]">•</span>
          <span>Nişanlar</span>
          <span className="text-[#a855f7]">•</span>
          <span>Ad Günləri</span>
          <span className="text-[#ff0055]">•</span>
          <span>Korporativ Tədbirlər</span>
          <span className="text-[#00f0ff]">•</span>
          <span>Xüsusi Partilər</span>
        </motion.p>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl font-normal leading-relaxed mb-10 text-slate-300"
        >
          Unudulmaz festival enerjisini, peşəkar səs sistemlərini, ağıllı işıq şoularını və coşğulu atmosferi xüsusi gününüzə gətirin.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12"
        >
          {/* Primary Book Now Button */}
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-black font-black text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_50px_rgba(168,85,247,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Calendar className="w-5 h-5 text-black group-hover:rotate-12 transition-transform" />
            <span>Bron Et</span>
          </button>

          {/* Secondary Watch Portfolio Button */}
          <button
            onClick={onPortfolioClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm uppercase tracking-widest hover:bg-white/20 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Play className="w-4 h-4 fill-current text-[#00f0ff] group-hover:scale-125 transition-transform" />
            <span>Portfolioya Bax</span>
          </button>
        </motion.div>

        {/* Floating Social Quick Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center gap-3 sm:gap-4 px-6 py-3 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider hidden sm:inline">Əlaqə:</span>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-[#a855f7] hover:bg-[#a855f7]/20 transition-all duration-300 flex items-center gap-2"
            title="Instagram"
          >
            <Instagram className="w-4 h-4 text-[#a855f7]" />
            <span className="text-xs font-semibold hidden md:inline">Instagram</span>
          </a>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-emerald-500 hover:bg-emerald-500/20 transition-all duration-300 flex items-center gap-2"
            title="WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold hidden md:inline">WhatsApp</span>
          </a>
          <a
            href={`tel:${CONTACT_INFO.phoneClean}`}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-[#00f0ff] hover:bg-[#00f0ff]/20 transition-all duration-300 flex items-center gap-2"
            title="Zəng"
          >
            <Phone className="w-4 h-4 text-[#00f0ff]" />
            <span className="text-xs font-semibold hidden md:inline">Zəng</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-[#ff0055] hover:bg-[#ff0055]/20 transition-all duration-300 flex items-center gap-2"
            title="E-poçt"
          >
            <Mail className="w-4 h-4 text-[#ff0055]" />
            <span className="text-xs font-semibold hidden md:inline">E-poçt</span>
          </a>
        </motion.div>
      </div>

      {/* Down Arrow Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff] transition-all duration-300 animate-bounce"
        aria-label="Haqqımızda bölməsinə keç"
      >
        <ArrowDown className="w-4 h-4" />
      </a>
    </section>
  );
};
