import React from 'react';
import { Disc3, Speaker, Sun, Mic, CloudFog, CheckCircle2, Cpu, RefreshCw, XCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Disc3,
  Speaker,
  Sun,
  Mic,
  CloudFog,
};

export const Equipment: React.FC = () => {
  const { equipment, equipmentLoading, equipmentError } = useAppContext();

  return (
    <section id="equipment" className="py-24 relative bg-[#07080e] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-xs font-bold text-[#00f0ff] uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5" /> Konsert Səviyyəli Texnologiya
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Müasir <span className="gradient-text-animated">Səs və İşıq Avadanlığı</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Təmiz akustika və fantastik işıq şouları təmin etmək üçün beynəlxalq festivallarda istifadə olunan dünya standartlı flaqman cihazlarından istifadə edirik.
          </p>
        </div>

        {/* Equipment Cards Grid */}
        {equipmentLoading ? (
          <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
            <RefreshCw className="w-10 h-10 mx-auto mb-3 text-gray-600 animate-spin" />
            <p className="font-bold text-sm">Avadanlıqlar yüklənir...</p>
          </div>
        ) : equipmentError ? (
          <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
            <XCircle className="w-10 h-10 mx-auto mb-3 text-red-400" />
            <p className="font-bold text-sm">{equipmentError}</p>
          </div>
        ) : equipment.length === 0 ? (
          <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
            <Cpu className="w-10 h-10 mx-auto mb-3 text-gray-600" />
            <p className="font-bold text-sm">Hələ heç bir avadanlıq əlavə edilməyib.</p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item) => {
            const IconComp = iconMap[item.iconName] || Disc3;
            return (
              <div
                key={item.id}
                className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-[#00f0ff]/50 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-[#0d0e17]">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-[#00f0ff]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-extrabold uppercase text-[#a855f7]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00f0ff] transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-2">
                      Texniki Göstəricilər:
                    </p>
                    {item.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00f0ff] flex-shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                  <span className="font-mono">Status: 100% Kalibrlənmiş</span>
                  <span className="text-[#00f0ff] font-bold">Pro Sertifikatlı</span>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
};
