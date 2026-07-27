import React from 'react';
import { MessageCircle, PhoneCall, Zap } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';

export const WhatsAppCTA: React.FC = () => {
  return (
    <section className="py-20 relative bg-[#050608] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15)_0,transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="glass-panel p-8 sm:p-14 rounded-3xl border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)] relative overflow-hidden">
          {/* Top Emerald Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-extrabold text-emerald-400 uppercase tracking-widest mb-4">
            <Zap className="w-3.5 h-3.5" /> Dərhal Cavab Zəmanəti
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase mb-4">
            Tədbiriniz Üçün DJ Lazımdır? <span className="text-emerald-400">WhatsApp-da Yazın</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Tarixlərin mövcudluğu, qiymətlər və ya xüsusi pleylistlər haqqında suallarınız var? Dərhal cavab almaq üçün {CONTACT_INFO.brandName} ilə birbaşa əlaqə saxlayın.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5 fill-black" />
              <span>WhatsApp-da Dərhal Əlaqə Saxlayın</span>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phoneClean}`}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#00f0ff]" />
              <span>Zəng Edin: {CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
