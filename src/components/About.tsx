import React from 'react';
import { motion } from 'motion/react';
import { Award, Music, Heart, Star, CheckCircle2, Disc3 } from 'lucide-react';

export const About: React.FC = () => {
  const stats = [
    { label: 'Keçirilən Tədbirlər', value: '100+', subtext: 'Dünya Üzrə Toylar və Partilər', icon: Music, color: 'text-[#00f0ff]' },
    { label: 'Xoşbəxt Qonaqlar', value: '500+', subtext: 'Coşğulu Rəqs Meydançaları', icon: Heart, color: 'text-[#a855f7]' },
    { label: 'İllik Təcrübə', value: '10+', subtext: 'Beynəlxalq Klub və Festival DJ-i', icon: Award, color: 'text-[#ff0055]' },
    { label: 'Müştəri Reytinqi', value: '5★', subtext: '100% Təsdiqlənmiş Rəylər', icon: Star, color: 'text-amber-400' },
  ];

  const highlights = [
    { title: 'Toy Mütəxəssisi', desc: 'Nikah mərasimi üçün zərif musiqilər və ziyafət üçün yüksək enerjili rəqs trekləri.' },
    { title: 'Parti Mütəxəssisi', desc: 'Open-format hitləri, EDM, Hip-Hop, House və unudulmaz klassiklərin peşəkar miksi.' },
    { title: 'Korporativ Tədbirlər', desc: 'Dəqiq, peşəkar aparıcılıq və lüks şoular üçün yüksək səviyyəli səs sistemi.' },
    { title: 'Peşəkar Avadanlıq', desc: 'Pioneer CDJ-3000 pultları, QSC/RCF dinamikləri və ağıllı işıq şouları.' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#08090f]">
      {/* Background glow accents */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Badge */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-xs font-bold text-[#00f0ff] uppercase tracking-widest mb-3">
            <Disc3 className="w-3.5 h-3.5 animate-spin" /> DJ GO Beats Haqqında
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Dünya Səviyyəli Səs, <span className="gradient-text-animated">Unudulmaz Enerji</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-[#a855f7] mx-auto mt-4 rounded-full" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Photo Frame Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden p-1 bg-gradient-to-tr from-[#00f0ff] via-[#a855f7] to-[#ff0055] shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              <div className="relative rounded-[22px] overflow-hidden bg-[#0d0e17]">
                <img
                  src="/about-dj.jpg"
                  alt="DJ GO Performing Live"
                  className="w-full h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent" />

                {/* Floating Badge on Photo */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-white/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase text-[#00f0ff] tracking-wider">Səs Ustası</p>
                      <h4 className="text-lg font-black text-white">DJ GO Beats</h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                      Bütün Dünyada Mövcuddur
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing Corner Accents */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#00f0ff]/20 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Story & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-tight">
              Yüksək Enerjili Gecələr və Fərdi Musiqi Anları Yaradırıq
            </h3>

            <p className="text-gray-300 text-base leading-relaxed mb-6">
              On ildən artıq beynəlxalq festival səhnələrində, VIP klublarda və lüks toy mərasimlərində çıxış təcrübəsinə malik <strong className="text-white">DJ GO Beats</strong> yüksek enerji və qüsursuz musiqi seçimi ilə tanınır.
            </p>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
              Hər bir çıxış kütlənin psixologiyasını dəqiq hiss etməyə, canlı keçidlərə və məkandakı əhval-ruhiyyəyə əsaslanır. İstər ağ buludlar altında romantik ilk rəqs, istərsə də 500 nəfərlik coşğulu rəqs meydançası olsun, DJ GO sizin arzunuza uyğun festival təcrübəsi təqdim edir.
            </p>

            {/* Highlight Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl glass-panel border border-white/10 hover:border-[#00f0ff]/40 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00f0ff] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-gray-400 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Animated Counters / Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-3xl border border-white/10 text-center relative overflow-hidden group hover:border-[#00f0ff]/50 transition-all duration-300"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>

                <h4 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                  {stat.value}
                </h4>
                <p className="text-xs font-bold text-gray-200 uppercase tracking-wider mb-1">
                  {stat.label}
                </p>
                <p className="text-[11px] text-gray-400">{stat.subtext}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
