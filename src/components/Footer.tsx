import React from 'react';
import {
  Disc3,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle
} from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import { Logo } from './Logo';

interface FooterProps {
  onAdminClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-[#040508] text-white pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-[radial-gradient(ellipse_at_bottom,rgba(0,240,255,0.1)_0,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo size="lg" />
            </div>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 max-w-sm">
              Toylar, korporativ tədbirlər və VIP məclislər üçün konsert səviyyəli səs sistemləri, işıq şouları və yüksək enerjili DJ xidməti təqdim edirik.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#a855f7] hover:text-[#a855f7] hover:bg-[#a855f7]/20 transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/20 transition-all"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:bg-[#00f0ff]/20 transition-all"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#ff0055] hover:text-[#ff0055] hover:bg-[#ff0055]/20 transition-all"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#00f0ff] mb-4">
              Keçidlər
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-medium">
              <li><a href="#hero" className="hover:text-white transition-colors">Ana Səhifə</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">DJ GO Haqqında</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Xidmətlər</a></li>
              <li><a href="#packages" className="hover:text-white transition-colors">Paketlər</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#equipment" className="hover:text-white transition-colors">Avadanlıq</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Suallar</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#a855f7] mb-4">
              Əlaqə
            </h4>
            <ul className="space-y-3 text-xs text-gray-300">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00f0ff] flex-shrink-0" />
                <a href={`tel:${CONTACT_INFO.phoneClean}`} className="hover:text-white">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff0055] flex-shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. Bütün Hüquqlar Qorunur.</p>
          <div className="flex items-center gap-4">
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                className="text-gray-400 hover:text-[#00f0ff] underline text-xs font-semibold transition-colors"
              >
                🔐 Admin Paneli (Giriş)
              </button>
            )}
            <p className="text-[10px] uppercase font-mono tracking-widest text-gray-400">
              Dünya Səviyyəli Tədbir Keyfiyyəti İlə Hazırlanmışdır
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
