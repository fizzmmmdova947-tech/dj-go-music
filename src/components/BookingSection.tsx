import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, MessageCircle, Send, AlertCircle } from 'lucide-react';
import { BookingFormData } from '../types';
import { CONTACT_INFO, PACKAGES_DATA } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

interface BookingSectionProps {
  preselectedPackageId?: string;
  customPackageText?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedPackageId,
  customPackageText,
}) => {
  const { addBooking } = useAppContext();

  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    eventType: 'Toy Ziyafəti',
    eventDate: '',
    location: '',
    packageId: preselectedPackageId || 'pkg-premium',
    estimatedGuests: '100-200 Qonaq',
    musicPreferences: '',
    message: customPackageText || '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.eventDate) {
      setError('Lütfən bütün tələb olunan xanaları doldurun (Ad, Telefon, E-poçt, Tarix).');
      return;
    }

    addBooking(formData);
    setSubmitted(true);
  };

  const buildWhatsAppRedirectUrl = () => {
    const text = `Salam DJ GO Beats!%0A%0ATədbirim üçün DJ rezervasiyası etmək istəyirəm:%0A• Ad Soyad: ${encodeURIComponent(formData.name)}%0A• Telefon/WhatsApp: ${encodeURIComponent(formData.whatsapp || formData.phone)}%0A• E-poçt: ${encodeURIComponent(formData.email)}%0A• Tədbir Növü: ${encodeURIComponent(formData.eventType)}%0A• Tarix: ${encodeURIComponent(formData.eventDate)}%0A• Məkan: ${encodeURIComponent(formData.location || 'Bəlli deyil')}%0A• Seçilmiş Paket: ${encodeURIComponent(formData.packageId)}%0A• Qeyd: ${encodeURIComponent(formData.message)}`;
    return `https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '')}?text=${text}`;
  };

  return (
    <section id="booking" className="py-24 relative bg-[#07080d] overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#00f0ff]/10 via-[#a855f7]/10 to-[#ff0055]/10 rounded-full blur-[220px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-xs font-bold text-[#00f0ff] uppercase tracking-widest mb-3">
            <Calendar className="w-3.5 h-3.5" /> Tarixinizi Rezerv Edin
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Tədbiri <span className="gradient-text-animated">Bron Edin</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Gələcək tədbiriniz üçün dünya səviyyəli DJ əyləncəsini təmin edin. Tez bir zamanda təsdiq almaq üçün aşağıdakı xanaları doldurun.
          </p>
        </div>

        {/* Booking Form Card / Success Screen */}
        <div className="glass-panel p-6 sm:p-12 rounded-3xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto mb-6 text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-3xl font-black text-white mb-2">Bron Sorğusu Qəbul Olundu!</h3>
              <p className="text-gray-300 text-sm max-w-md mx-auto mb-6">
                Təşəkkür edirik, <strong className="text-[#00f0ff]">{formData.name}</strong>! <strong className="text-white">{formData.eventDate}</strong> tarixi üçün sorğunuz qeydə alındı. Komandamız tezliklə sizinlə əlaqə saxlayacaq.
              </p>

              {/* Instant WhatsApp Direct Confirmation */}
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 max-w-lg mx-auto mb-8">
                <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider mb-3">
                  Dərhal Təsdiq Almaq İstəyirsiniz?
                </p>
                <a
                  href={buildWhatsAppRedirectUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-black" />
                  <span>WhatsApp Vasitəsilə Təfərrüatları Göndərin</span>
                </a>
              </div>

              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-bold text-gray-400 hover:text-white underline"
              >
                Yenidən sorğu göndər
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Ad və Soyad *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="məsələn: Əli Məmmədov"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    E-poçt Ünvanı *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="məsələn: ali@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Telefon Nömrəsi *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="məsələn: +994 50 123 45 67"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    WhatsApp Nömrəsi
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    placeholder="məsələn: +994 50 123 45 67"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* Event Type */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Tədbir Kateqoriyası *
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] outline-none"
                  >
                    <option value="Toy Ziyafəti" className="bg-[#090a10]">Toy Ziyafəti</option>
                    <option value="Nişan Mərasimi" className="bg-[#090a10]">Nişan Mərasimi</option>
                    <option value="Ad Günü" className="bg-[#090a10]">Ad Günü Partisi</option>
                    <option value="Korporativ" className="bg-[#090a10]">Korporativ Tədbir / Qala</option>
                    <option value="Xüsusi Partiya" className="bg-[#090a10]">Xüsusi Villa / Yaxta Partisi</option>
                    <option value="Klub / Festival" className="bg-[#090a10]">Klub / Festival Çıxışı</option>
                  </select>
                </div>

                {/* Event Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Tədbir Tarixi *
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    required
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* Event Location */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Məkan / Şəhər
                  </label>
                  <input
                    type="text"
                    name="location"
                    placeholder="məsələn: Bakı, Şahdağ, Restoran / Şadlıq Sarayı"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                  />
                </div>

                {/* Package Tier */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Paket Seçimi
                  </label>
                  <select
                    name="packageId"
                    value={formData.packageId}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] outline-none"
                  >
                    {PACKAGES_DATA.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#090a10]">
                        {p.name} ({p.startingPrice} AZN)
                      </option>
                    ))}
                    <option value="custom" className="bg-[#090a10]">Fərdi Paket / Hələ Dəqiq Deyil</option>
                  </select>
                </div>
              </div>

              {/* Message / Special Requests */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                  Xüsusi İstəklər / Musiqi Janrları / Qeydlər
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tədbirinizin vizyonu, sevimli mahnılarınız və ya xüsusi işıqlandırma tələbləri haqqında qeyd edin..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] outline-none transition-all"
                />
              </div>

              {/* Large Animated BOOK NOW Button */}
              <button
                type="submit"
                className="w-full py-5 rounded-full bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-black font-black text-sm uppercase tracking-widest shadow-[0_0_35px_rgba(0,240,255,0.4)] hover:shadow-[0_0_60px_rgba(168,85,247,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5 text-black" />
                <span>BRON ET</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
