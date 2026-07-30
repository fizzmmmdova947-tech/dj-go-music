import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3, Menu, X, Phone, Instagram, Calendar, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import { Logo } from './Logo';

interface NavbarProps {
  onBookClick: () => void;
  onAdminClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick, onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const sections = ['hero', 'about', 'services', 'packages', 'portfolio', 'equipment', 'reviews', 'faq', 'booking'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Ana Səhifə', href: '#hero' },
    { label: 'Haqqımızda', href: '#about' },
    { label: 'Xidmətlər', href: '#services' },
    { label: 'Paketlər', href: '#packages' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Avadanlıq', href: '#equipment' },
    { label: 'Rəylər', href: '#reviews' },
    { label: 'Suallar', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMobileNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    // Wait for the drawer's close animation (see `exit` transition below) to
    // finish before scrolling, otherwise scrollIntoView fires mid-collapse
    // and never reaches the target.
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080d]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <Logo size="md" src="/logo-pdf.png" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
          {navLinks.map((link) => {
            const isTargetActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 relative ${
                  isTargetActive
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isTargetActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/30 via-[#a855f7]/30 to-[#ff0055]/30 rounded-full border border-[#00f0ff]/50 shadow-[0_0_12px_rgba(0,240,255,0.3)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Quick Contact & Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onAdminClick}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center gap-1.5 text-xs font-bold text-gray-300"
            title="Admin Paneli"
          >
            <ShieldCheck className="w-4 h-4 text-[#00f0ff]" />
            <span className="hidden xl:inline">Admin</span>
          </button>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#a855f7] hover:text-[#a855f7] hover:shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all duration-300"
            title="Instagram"
          >
            <Instagram className="w-4 h-4 text-gray-300 hover:text-white" />
          </a>
          <a
            href={`tel:${CONTACT_INFO.phoneClean}`}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300"
            title="Zəng Edin"
          >
            <Phone className="w-4 h-4 text-gray-300 hover:text-white" />
          </a>

          <button
            onClick={onBookClick}
            className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-xs transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.25)]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] rounded-full group-hover:scale-105 transition-transform duration-300" />
            <span className="relative px-5 py-2.5 rounded-full bg-[#090a10] flex items-center gap-2 group-hover:bg-opacity-80 transition-all duration-300">
              <Calendar className="w-3.5 h-3.5 text-[#00f0ff]" />
              <span className="text-white tracking-wider uppercase font-bold">BRON ET</span>
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onBookClick}
            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black font-extrabold text-[11px] uppercase tracking-wider md:hidden"
          >
            Bron Et
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:border-[#00f0ff]"
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#ff0055]" /> : <Menu className="w-6 h-6 text-[#00f0ff]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0c14]/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNavClick(link.href);
                  }}
                  className="text-base font-semibold text-gray-200 hover:text-[#00f0ff] py-2 border-b border-white/5 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#00f0ff]">→</span>
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onAdminClick();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-gray-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#00f0ff]" />
                  <span>Admin Paneli (Giriş)</span>
                </button>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-center font-bold text-xs uppercase tracking-wider"
                  >
                    WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onBookClick();
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black text-center font-extrabold text-xs uppercase tracking-wider"
                  >
                    Tədbiri Bron Et
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
