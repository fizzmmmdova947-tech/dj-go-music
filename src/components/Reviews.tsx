import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[currentIndex];

  return (
    <section id="reviews" className="py-24 relative bg-[#06070a] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">
            <Star className="w-3.5 h-3.5 fill-amber-400" /> 100% 5-Ulduzlu Rəylər
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Müştəri <span className="gradient-text-animated">Təəssüratları və Rəylər</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            DJ GO Beats-ə öz xüsusi günlərini etibar edən gəlinlər, bəylər, korporativ təşkilatçılar və qonaqların rəyləri.
          </p>
        </div>

        {/* Google Style Trust Badges */}
        <div className="flex justify-center items-center gap-6 mb-12 flex-wrap">
          <div className="px-5 py-2.5 rounded-2xl glass-panel border border-white/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-xs">
              G
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-[10px] text-gray-300 font-bold mt-0.5">Google Rəylərində 5.0 Reytinq</p>
            </div>
          </div>

          <div className="px-5 py-2.5 rounded-2xl glass-panel border border-white/10 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">100% Təsdiqlənmiş Tədbirlər</p>
              <p className="text-[10px] text-gray-400">Etimadlı Beynəlxalq DJ</p>
            </div>
          </div>
        </div>

        {/* Testimonial Animated Slider */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 relative overflow-hidden"
            >
              <Quote className="absolute top-6 right-8 w-20 h-20 text-white/5 pointer-events-none" />

              <div className="flex items-center gap-1 text-amber-400 mb-6">
                {[...Array(activeReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>

              <p className="text-lg sm:text-2xl font-medium text-gray-100 italic leading-relaxed mb-8">
                "{activeReview.comment}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-white/10 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#00f0ff]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-base font-black text-white flex items-center gap-1.5">
                      <span>{activeReview.name}</span>
                      {activeReview.verified && (
                        <CheckCircle2 className="w-4 h-4 text-[#00f0ff]" title="Təsdiqlənmiş Müştəri" />
                      )}
                    </h4>
                    <p className="text-xs font-bold text-[#a855f7]">{activeReview.role} • {activeReview.eventType}</p>
                    <p className="text-[10px] text-gray-400">{activeReview.location} ({activeReview.date})</p>
                  </div>
                </div>

                {/* Slider Indicators */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#00f0ff] hover:text-black transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-mono text-gray-400 px-2">
                    {currentIndex + 1} / {TESTIMONIALS.length}
                  </span>
                  <button
                    onClick={handleNext}
                    className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#00f0ff] hover:text-black transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
