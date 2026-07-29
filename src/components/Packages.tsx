import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Calendar, Star, MapPin, MessageCircle, Gift } from 'lucide-react';
import { PACKAGES_DATA, CONTACT_INFO } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

interface PackagesProps {
  onSelectPackageForBooking: (packageId: string, customText?: string) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'Bütün Paketlər' },
  { id: 'Toy Disco', label: '🪩 Toy Disco' },
  { id: 'Nişan', label: '💍 Nişan' },
  { id: 'Xına', label: '👑 Xına' },
  { id: 'Ad Günü / Məzun', label: '🎉 Ad Günü & Məzun' },
  { id: 'Açıq Hava / Bağ Evi', label: '🌴 Açıq Hava & Bağ Evi' },
];

export const Packages: React.FC<PackagesProps> = ({ onSelectPackageForBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { packages } = useAppContext();

  // Use the API-backed data once it has loaded successfully; until then (or
  // if the request fails, errors, times out, or comes back empty), silently
  // render the bundled static data so this section never changes visually
  // or goes blank.
  const sourcePackages = packages.length > 0 ? packages : PACKAGES_DATA;

  const filteredPackages = selectedCategory === 'all'
    ? sourcePackages
    : sourcePackages.filter((p) => p.category === selectedCategory);

  return (
    <section id="packages" className="py-24 relative bg-[#07080c] overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#a855f7]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-xs font-bold text-[#00f0ff] uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Şəffaf Qiymətlər & Eksklüziv Hədiyyələr
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Xidmət Və <span className="gradient-text-animated">Performans Paketləri</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Məclisinizin növünə uyğun paket seçin. Hər büdçəyə uyğun xüsusi DJ, səs, işıq və şou həllərimiz mövcuddur.
          </p>
        </div>

        {/* Location Notice Banner (Baku vs Regions Disclaimer) */}
        <div className="mb-12 glass-panel p-6 sm:p-8 rounded-3xl border border-[#00f0ff]/30 bg-gradient-to-r from-[#0e1220]/90 via-[#150d2a]/90 to-[#0e1220]/90 relative overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.15)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/20 border border-[#00f0ff]/40 flex items-center justify-center flex-shrink-0 text-[#00f0ff] mt-1">
                <MapPin className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#00f0ff] bg-[#00f0ff]/10 px-2.5 py-0.5 rounded-full border border-[#00f0ff]/30">
                    Məkan Məlumatı
                  </span>
                  <span className="text-xs font-bold text-gray-300">Bakı & Regionlar</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Qiymətlər Bakı Şəhərinə Aiddir!
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                  Göstərilən paket qiymətləri <strong className="text-white">Bakı şəhəri</strong> üçün nəzərdə tutulmuşdur. <strong className="text-[#00f0ff]">Rayonlar üçün</strong> məsafə və məkana uyğun fərdi qiymətləndirmə aparılır. Paketlərimizin ümumi qiyməti 150 AZN-dən 8000 AZN-ə qədər dəyişir (Toy günü keçirilən xına paketləri 300 AZN-dən başlayır).
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Salam!%20Rayonda%20t%C9%99dbir%20%C3%BC%C3%A7%C3%BCn%20qiym%C9%99t%20hesablamaq%20ist%C9%99yir%C9%99m.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-6 py-3.5 rounded-full bg-[#25D366] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20bd5a] transition-all shadow-[0_0_20px_rgba(37,211,102,0.4)] whitespace-nowrap flex-shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Rayonlar üçün WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105'
                    : 'glass-panel text-gray-300 hover:text-white hover:border-[#00f0ff]/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {filteredPackages.map((pkg, idx) => {
            const isPopular = pkg.popular;
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-panel p-8 rounded-3xl relative flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'border-2 border-[#00f0ff] shadow-[0_0_40px_rgba(0,240,255,0.25)] bg-[#0e1220]/90'
                    : 'border border-white/10 hover:border-[#a855f7]/50'
                }`}
              >
                {/* Most Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black text-[11px] font-extrabold uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.5)] flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-black" />
                    <span>Ən Çox Seçilən Paket</span>
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#00f0ff]">
                      {pkg.category ? `${pkg.category} • ` : ''}{pkg.subtitle}
                    </span>
                    <h3 className="text-2xl font-black text-white mt-1">{pkg.name}</h3>
                    <p className="text-xs text-gray-400 mt-2 font-medium">{pkg.idealFor}</p>
                  </div>

                  {/* Price in AZN */}
                  <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-gray-400 font-bold uppercase">Qiymət:</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-white">{pkg.startingPrice}</span>
                        <span className="text-lg font-bold text-[#00f0ff]">AZN</span>
                      </div>
                    </div>
                  </div>

                  {/* Feature Checkmarks */}
                  <div className="space-y-2.5 mb-6">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-2">
                      Paketə Daxildir:
                    </p>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-200">
                        <Check className="w-4 h-4 text-[#00f0ff] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Included Free Gifts */}
                  {pkg.gifts && pkg.gifts.length > 0 && (
                    <div className="mb-6 p-3.5 rounded-2xl bg-[#a855f7]/10 border border-[#a855f7]/30">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#a855f7] uppercase tracking-wider mb-2">
                        <Gift className="w-4 h-4" />
                        <span>Hədiyyə Aksesuarlar:</span>
                      </div>
                      <div className="space-y-1.5">
                        {pkg.gifts.map((g, gIdx) => (
                          <p key={gIdx} className="text-xs text-gray-300 flex items-center gap-1.5">
                            <span className="text-[#a855f7]">•</span> {g}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => onSelectPackageForBooking(pkg.id)}
                  className={`w-full py-4 rounded-full font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 mt-4 ${
                    isPopular
                      ? 'bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-black shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-105'
                      : 'bg-white/10 hover:bg-[#00f0ff] hover:text-black border border-white/20 text-white'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Sifariş Et / Bron Et</span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
