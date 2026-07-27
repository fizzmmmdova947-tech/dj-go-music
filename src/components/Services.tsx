import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HeartHandshake,
  Sparkles,
  PartyPopper,
  Building2,
  GlassWater,
  Disc3,
  Zap,
  Speaker,
  Sun,
  CloudFog,
  Mic,
  Sliders,
  Check,
  ArrowRight,
  Calendar,
  X
} from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  HeartHandshake,
  Sparkles,
  PartyPopper,
  Building2,
  GlassWater,
  Disc3,
  Zap,
  Speaker,
  Sun,
  CloudFog,
  Mic,
  Sliders,
};

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForBooking }) => {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-24 relative bg-[#06070b] overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#ff0055]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/30 text-xs font-bold text-[#a855f7] uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5" /> Yüksək Səviyyəli Şou və Xidmətlər
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Özəl DJ və <span className="gradient-text-animated">Əyləncə Həlləri</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Kiçik özəl məclislərdən 2,000-dən çox qonağı olan festival səhnələrinə qədər, ən müasir səs avadanlıqları, işıq şouları və bənzərsiz DJ sənətkarlığı təqdim edirik.
          </p>
        </div>

        {/* Services 12-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Disc3;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-[#00f0ff]/50 transition-all duration-300 relative group flex flex-col justify-between"
              >
                {/* Glowing top line */}
                <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00f0ff]/20 to-[#a855f7]/20 border border-[#00f0ff]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 text-[#00f0ff]" />
                    </div>

                    {service.badge && (
                      <span className="px-3 py-1 rounded-full bg-[#ff0055]/20 border border-[#ff0055]/40 text-[#ff0055] text-[10px] font-black uppercase tracking-wider">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00f0ff] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-3.5 h-3.5 text-[#00f0ff] flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs font-bold text-gray-300 hover:text-[#00f0ff] flex items-center gap-1 transition-colors"
                  >
                    <span>Ətraflı Bax</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForBooking(service.title)}
                    className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#00f0ff] hover:text-black border border-white/10 text-white font-bold text-[11px] uppercase tracking-wider transition-all duration-300"
                  >
                    Sifariş Et
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel max-w-lg w-full p-8 rounded-3xl border border-white/20 relative overflow-hidden"
            >
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#00f0ff]/20 border border-[#00f0ff]/40 text-[#00f0ff]">
                  <Disc3 className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#00f0ff] uppercase tracking-wider">
                    {activeModalService.category} Xidməti
                  </span>
                  <h3 className="text-2xl font-black text-white">{activeModalService.title}</h3>
                </div>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {activeModalService.description} Peşəkar DJ komandamız tədbiriniz üçün fərdi pleylistlər, büllur kimi təmiz səs, ağıllı işıqlandırma və proqramın dəqiq idarə olunmasını təmin edir.
              </p>

              <h4 className="text-xs font-extrabold uppercase tracking-widest text-gray-400 mb-3">
                Daxil Olan Əsas Özəlliklər:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                {activeModalService.features.map((f, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs text-white">
                    <Check className="w-4 h-4 text-[#00f0ff]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceForBooking(title);
                  }}
                  className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Bu Xidməti Bron Et</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
