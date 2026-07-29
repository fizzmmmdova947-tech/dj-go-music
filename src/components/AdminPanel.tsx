import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  LogOut,
  Calendar,
  Image as ImageIcon,
  Video,
  Plus,
  Trash2,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Search,
  RefreshCw,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  ArrowLeft,
  X,
  Upload,
  UserCheck,
  SlidersHorizontal,
  FileText,
  Pencil,
  Cpu,
  Package as PackageIcon,
  Star,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import {
  BookingRequest,
  PhotoPortfolioItem,
  VideoPortfolioItem,
  EquipmentItem,
  BookingFormData,
  PackageItem,
} from '../types';
import { PACKAGES_DATA, CONTACT_INFO } from '../data/mockData';
import { useConfirmDialog } from '../hooks/useConfirmDialog';

interface AdminPanelProps {
  onClose: () => void;
}

// Converts an image source (a data: URL from a local file picker, or a
// remote http(s) URL pasted by the admin) into a real File so it can be
// uploaded to the Laravel API's storage-backed image/thumbnail fields.
const urlToFile = async (url: string, filename: string): Promise<File> => {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: blob.type || 'image/jpeg' });
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const {
    bookings,
    bookingsLoading,
    bookingsError,
    photos,
    videos,
    photosLoading,
    photosError,
    videosLoading,
    videosError,
    equipment,
    equipmentLoading,
    equipmentError,
    packages,
    packagesLoading,
    packagesError,
    isAdminLoggedIn,
    addBooking,
    updateBookingStatus,
    deleteBooking,
    addPhoto,
    updatePhoto,
    deletePhoto,
    addVideo,
    updateVideo,
    deleteVideo,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    addPackage,
    updatePackage,
    deletePackage,
    loginAdmin,
    logoutAdmin,
    resetAllData,
  } = useAppContext();

  // Custom confirm()/alert() replacement — see src/hooks/useConfirmDialog.tsx
  const { confirmDialog, notifyDialog, dialog: confirmModal } = useConfirmDialog();

  // Login PIN state
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState<'bookings' | 'photos' | 'videos' | 'equipment' | 'packages'>('bookings');

  // Same category set as the public Packages section (src/components/Packages.tsx)
  // so packages created here stay filterable on the live site.
  const PACKAGE_CATEGORIES = ['Toy Disco', 'Nişan', 'Xına', 'Ad Günü / Məzun', 'Açıq Hava / Bağ Evi'];

  // Search & Filter
  const [bookingSearch, setBookingSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('bütün');

  // Modals
  const [showAddBookingModal, setShowAddBookingModal] = useState(false);
  const [showAddPhotoModal, setShowAddPhotoModal] = useState(false);
  const [showAddVideoModal, setShowAddVideoModal] = useState(false);
  const [showAddEquipmentModal, setShowAddEquipmentModal] = useState(false);
  const [showAddPackageModal, setShowAddPackageModal] = useState(false);

  // Edit Photo/Video state
  const [editingPhoto, setEditingPhoto] = useState<PhotoPortfolioItem | null>(null);
  const [editPhotoForm, setEditPhotoForm] = useState<{ imageFile: File | null }>({ imageFile: null });

  const [editingVideo, setEditingVideo] = useState<VideoPortfolioItem | null>(null);
  const [editVideoForm, setEditVideoForm] = useState<{
    videoFile: File | null;
    thumbnailFile: File | null;
  }>({ videoFile: null, thumbnailFile: null });

  const [editingEquipment, setEditingEquipment] = useState<EquipmentItem | null>(null);
  const [editEquipmentForm, setEditEquipmentForm] = useState<{
    name: string;
    imageFile: File | null;
  }>({ name: '', imageFile: null });

  // Package form shape shared by Add & Edit modals. Array fields (features/
  // gifts/notIncluded) are edited as one-item-per-line text and split/joined
  // on submit/open rather than building a dynamic list-of-inputs UI.
  interface PackageFormState {
    name: string;
    subtitle: string;
    category: string;
    startingPrice: string;
    durationHours: string;
    popular: boolean;
    idealFor: string;
    featuresText: string;
    giftsText: string;
    notIncludedText: string;
  }

  const emptyPackageForm: PackageFormState = {
    name: '',
    subtitle: '',
    category: PACKAGE_CATEGORIES[0],
    startingPrice: '',
    durationHours: '',
    popular: false,
    idealFor: '',
    featuresText: '',
    giftsText: '',
    notIncludedText: '',
  };

  const [newPackage, setNewPackage] = useState<PackageFormState>(emptyPackageForm);
  const [editingPackage, setEditingPackage] = useState<PackageItem | null>(null);
  const [editPackageForm, setEditPackageForm] = useState<PackageFormState>(emptyPackageForm);

  // New Booking Form State
  const [newBookingData, setNewBookingData] = useState<BookingFormData>({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    eventType: 'Toy Ziyafəti',
    eventDate: '',
    location: '',
    packageId: 'pkg-premium',
    estimatedGuests: '150-200 Qonaq',
    musicPreferences: '',
    message: '',
  });

  // New Photo Form State
  const [newPhoto, setNewPhoto] = useState<{
    imageUrl: string;
    imageFile: File | null;
  }>({
    imageUrl: '',
    imageFile: null,
  });

  // New Video Form State
  const [newVideo, setNewVideo] = useState<{
    videoFile: File | null;
    thumbnail: string;
    duration: string;
    location: string;
    thumbnailFile: File | null;
  }>({
    videoFile: null,
    thumbnail: '',
    duration: '3:30',
    location: 'Bakı',
    thumbnailFile: null,
  });

  // New Equipment Form State
  const [newEquipment, setNewEquipment] = useState<{
    name: string;
    imageUrl: string;
    imageFile: File | null;
  }>({
    name: '',
    imageUrl: '',
    imageFile: null,
  });

  // Handle Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(pinInput);
    if (!success) {
      setLoginError('Səhv parol! Lütfən parolu yenidən yoxlayın.');
    } else {
      setLoginError('');
      setPinInput('');
    }
  };

  // Image File Upload Helper
  const handleImageFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    callback: (url: string, file: File) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          callback(reader.result, file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Manual Add Booking
  const handleAddBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookingData.name || !newBookingData.phone) return;
    try {
      await addBooking(newBookingData);
      setShowAddBookingModal(false);
      setNewBookingData({
        name: '',
        phone: '',
        whatsapp: '',
        email: '',
        eventType: 'Toy Ziyafəti',
        eventDate: '',
        location: '',
        packageId: 'pkg-premium',
        estimatedGuests: '150-200 Qonaq',
        musicPreferences: '',
        message: '',
      });
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Bron əlavə edilərkən xəta baş verdi.',
      });
    }
  };

  // Handle Add Photo
  const handleAddPhotoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhoto.imageUrl) return;
    try {
      const imageFile = newPhoto.imageFile ?? (await urlToFile(newPhoto.imageUrl, `photo-${Date.now()}.jpg`));
      await addPhoto({
        image: imageFile,
      });
      setShowAddPhotoModal(false);
      setNewPhoto({ imageUrl: '', imageFile: null });
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Şəkil əlavə edilərkən xəta baş verdi.',
      });
    }
  };

  // Handle Edit Photo
  const openEditPhoto = (photo: PhotoPortfolioItem) => {
    setEditingPhoto(photo);
    setEditPhotoForm({
      imageFile: null,
    });
  };

  const handleEditPhotoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhoto) return;
    try {
      await updatePhoto(editingPhoto.id, {
        image: editPhotoForm.imageFile ?? undefined,
      });
      setEditingPhoto(null);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Şəkil yenilənərkən xəta baş verdi.',
      });
    }
  };

  // Handle Add Video
  const handleAddVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideo.videoFile) return;

    try {
      const thumbnailSource =
        newVideo.thumbnail ||
        'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop';
      const thumbnailFile = newVideo.thumbnailFile ?? (await urlToFile(thumbnailSource, `video-${Date.now()}.jpg`));

      await addVideo({
        video: newVideo.videoFile,
        thumbnail: thumbnailFile,
        duration: newVideo.duration || '3:00',
        location: newVideo.location || 'Bakı, Azərbaycan',
        views: '0 baxış',
      });
      setShowAddVideoModal(false);
      setNewVideo({
        videoFile: null,
        thumbnail: '',
        duration: '3:30',
        location: 'Bakı',
        thumbnailFile: null,
      });
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Video əlavə edilərkən xəta baş verdi.',
      });
    }
  };

  // Handle Edit Video
  const openEditVideo = (video: VideoPortfolioItem) => {
    setEditingVideo(video);
    setEditVideoForm({
      videoFile: null,
      thumbnailFile: null,
    });
  };

  const handleEditVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo) return;

    try {
      await updateVideo(editingVideo.id, {
        video: editVideoForm.videoFile ?? undefined,
        thumbnail: editVideoForm.thumbnailFile ?? undefined,
      });
      setEditingVideo(null);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Video yenilənərkən xəta baş verdi.',
      });
    }
  };

  // Handle Add Equipment
  const handleAddEquipmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEquipment.name || !newEquipment.imageUrl) return;

    try {
      const imageFile = newEquipment.imageFile ?? (await urlToFile(newEquipment.imageUrl, `equipment-${Date.now()}.jpg`));

      await addEquipment({
        name: newEquipment.name,
        image: imageFile,
      });
      setShowAddEquipmentModal(false);
      setNewEquipment({ name: '', imageUrl: '', imageFile: null });
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Avadanlıq əlavə edilərkən xəta baş verdi.',
      });
    }
  };

  // Handle Edit Equipment
  const openEditEquipment = (item: EquipmentItem) => {
    setEditingEquipment(item);
    setEditEquipmentForm({
      name: item.name,
      imageFile: null,
    });
  };

  const handleEditEquipmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEquipment) return;

    try {
      await updateEquipment(editingEquipment.id, {
        name: editEquipmentForm.name,
        image: editEquipmentForm.imageFile ?? undefined,
      });
      setEditingEquipment(null);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Avadanlıq yenilənərkən xəta baş verdi.',
      });
    }
  };

  // Package array fields (features/gifts/notIncluded) round-trip through
  // plain textareas as one entry per line.
  const linesToArray = (text: string): string[] =>
    text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

  const arrayToLines = (items?: string[]): string => (items ?? []).join('\n');

  const packageFormToPayload = (form: PackageFormState) => ({
    name: form.name,
    subtitle: form.subtitle,
    category: form.category || undefined,
    startingPrice: Number(form.startingPrice),
    durationHours: form.durationHours ? Number(form.durationHours) : undefined,
    popular: form.popular,
    idealFor: form.idealFor,
    features: linesToArray(form.featuresText),
    gifts: form.giftsText ? linesToArray(form.giftsText) : undefined,
    notIncluded: form.notIncludedText ? linesToArray(form.notIncludedText) : undefined,
  });

  // Handle Add Package
  const handleAddPackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackage.name || !newPackage.subtitle || !newPackage.startingPrice || !newPackage.idealFor) return;
    if (linesToArray(newPackage.featuresText).length === 0) return;

    try {
      await addPackage(packageFormToPayload(newPackage));
      setShowAddPackageModal(false);
      setNewPackage(emptyPackageForm);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Paket əlavə edilərkən xəta baş verdi.',
      });
    }
  };

  // Handle Edit Package
  const openEditPackage = (pkg: PackageItem) => {
    setEditingPackage(pkg);
    setEditPackageForm({
      name: pkg.name,
      subtitle: pkg.subtitle,
      category: pkg.category || PACKAGE_CATEGORIES[0],
      startingPrice: String(pkg.startingPrice),
      durationHours: pkg.durationHours ? String(pkg.durationHours) : '',
      popular: !!pkg.popular,
      idealFor: pkg.idealFor,
      featuresText: arrayToLines(pkg.features),
      giftsText: arrayToLines(pkg.gifts),
      notIncludedText: arrayToLines(pkg.notIncluded),
    });
  };

  const handleEditPackageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;

    try {
      await updatePackage(editingPackage.id, packageFormToPayload(editPackageForm));
      setEditingPackage(null);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Paket yenilənərkən xəta baş verdi.',
      });
    }
  };

  // Packages are rendered sorted by sortOrder so the move up/down controls
  // operate on the same order the admin sees; sortOrder swap payloads are
  // sent as two separate updates rather than a dedicated reorder endpoint.
  const sortedPackages = [...packages].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const movePackage = async (pkg: PackageItem, direction: 'up' | 'down') => {
    const index = sortedPackages.findIndex((p) => p.id === pkg.id);
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= sortedPackages.length) return;

    const neighbor = sortedPackages[swapIndex];
    try {
      await Promise.all([
        updatePackage(pkg.id, { sortOrder: neighbor.sortOrder ?? 0 }),
        updatePackage(neighbor.id, { sortOrder: pkg.sortOrder ?? 0 }),
      ]);
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Sıra dəyişdirilərkən xəta baş verdi.',
      });
    }
  };

  const togglePackagePopular = async (pkg: PackageItem) => {
    try {
      await updatePackage(pkg.id, { popular: !pkg.popular });
    } catch (error) {
      notifyDialog({
        title: 'Xəta',
        description: error instanceof Error ? error.message : 'Paket yenilənərkən xəta baş verdi.',
      });
    }
  };

  // Filtered Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.phone.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.email.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.location.toLowerCase().includes(bookingSearch.toLowerCase());

    const matchesStatus = statusFilter === 'bütün' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats calculation
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;

  // Build WhatsApp chat link for client
  const getClientWhatsAppUrl = (b: BookingRequest) => {
    const text = `Salam ${b.name}! DJ GO Beats xidməti ilə bağlı ${b.eventDate} tarixli rezervasiya sorğunuz qəbul olundu. Müzakirə üçün sizinlə əlaqə saxlayırıq.`;
    const cleanPhone = (b.whatsapp || b.phone).replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  // LOGIN SCREEN
  if (!isAdminLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 max-w-md w-full relative shadow-[0_0_60px_rgba(0,240,255,0.2)]"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00f0ff] to-[#a855f7] p-0.5 mx-auto mb-4 shadow-[0_0_25px_rgba(0,240,255,0.4)]">
              <div className="w-full h-full rounded-[14px] bg-[#090a10] flex items-center justify-center">
                <Lock className="w-8 h-8 text-[#00f0ff]" />
              </div>
            </div>
            <h2 className="text-2xl font-black text-white uppercase tracking-wide">
              DJ GO <span className="text-[#00f0ff]">Admin Panel</span>
            </h2>
            <p className="text-xs text-gray-400 mt-2">
              Bron müraciətlərini idarə etmək və portfolionuzu yeniləmək üçün parolu daxil edin.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Admin Şifrəsi / PIN
              </label>
              <input
                type="password"
                required
                placeholder="Parolu daxil edin"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-mono text-center tracking-widest text-lg outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-xs font-bold text-red-400 text-center bg-red-500/10 p-3 rounded-xl border border-red-500/30">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055] text-black font-black text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-[1.02] transition-transform"
            >
              DAXİL OL
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-[11px] text-gray-400">
              💡 Test rejimi üçün parol: <strong className="text-[#00f0ff]">admin123</strong>
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // LOGGED IN ADMIN DASHBOARD
  return (
    <div className="fixed inset-0 z-50 bg-[#06070a] text-white overflow-y-auto">
      {/* Top Fixed Admin Header */}
      <header className="sticky top-0 z-40 bg-[#090a10]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
              DJ GO BEATS <span className="text-[#00f0ff]">ADMIN PANLEI</span>
            </h1>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> İnzibatçı Sessiyası Aktivdir
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetAllData}
            title="Məlumatları İlk Vəziyyətə Qaytar"
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-amber-400 hover:bg-amber-400/10 transition-colors hidden sm:flex items-center gap-1.5 text-xs font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Sıfırla</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#00f0ff]" />
            <span className="hidden sm:inline">Sayta Bax</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Çıxış</span>
          </button>
        </div>
      </header>

      {/* Main Dashboard Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel p-5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase mb-2">
              <span>Toplam Müraciətlər</span>
              <Calendar className="w-4 h-4 text-[#00f0ff]" />
            </div>
            <p className="text-3xl font-black text-white">{bookings.length}</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5">
            <div className="flex items-center justify-between text-amber-300 text-xs font-bold uppercase mb-2">
              <span>Gözləyən Bronlar</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-3xl font-black text-amber-400">{pendingCount}</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
            <div className="flex items-center justify-between text-emerald-300 text-xs font-bold uppercase mb-2">
              <span>Təsdiqlənənlər</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-emerald-400">{confirmedCount}</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[#a855f7]/30 bg-[#a855f7]/5">
            <div className="flex items-center justify-between text-[#a855f7] text-xs font-bold uppercase mb-2">
              <span>Portfolio Media</span>
              <Sparkles className="w-4 h-4 text-[#a855f7]" />
            </div>
            <p className="text-3xl font-black text-white">{photos.length + videos.length}</p>
          </div>
        </div>

        {/* Dashboard Main Tabs Navigation */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === 'bookings'
                  ? 'bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Bron Müraciətləri ({bookings.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('photos')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === 'photos'
                  ? 'bg-[#a855f7] text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Fotolar ({photos.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('videos')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === 'videos'
                  ? 'bg-[#ff0055] text-white shadow-[0_0_20px_rgba(255,0,85,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Videolar ({videos.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('equipment')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === 'equipment'
                  ? 'bg-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Avadanlıq ({equipment.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('packages')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === 'packages'
                  ? 'bg-amber-400 text-black shadow-[0_0_20px_rgba(251,191,36,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray-300 hover:text-white'
              }`}
            >
              <PackageIcon className="w-4 h-4" />
              <span>Paketlər ({packages.length})</span>
            </button>
          </div>

          {/* Action button based on active tab */}
          <div>
            {activeTab === 'bookings' && (
              <button
                onClick={() => setShowAddBookingModal(true)}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <Plus className="w-4 h-4" />
                <span>Şifahi Bron Əlavə Et</span>
              </button>
            )}

            {activeTab === 'photos' && (
              <button
                onClick={() => setShowAddPhotoModal(true)}
                className="px-5 py-3 rounded-xl bg-[#a855f7] hover:bg-[#a855f7]/80 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Foto Əlavə Et</span>
              </button>
            )}

            {activeTab === 'videos' && (
              <button
                onClick={() => setShowAddVideoModal(true)}
                className="px-5 py-3 rounded-xl bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(255,0,85,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Video Əlavə Et</span>
              </button>
            )}

            {activeTab === 'equipment' && (
              <button
                onClick={() => setShowAddEquipmentModal(true)}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Avadanlıq Əlavə Et</span>
              </button>
            )}

            {activeTab === 'packages' && (
              <button
                onClick={() => setShowAddPackageModal(true)}
                className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(251,191,36,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Paket Əlavə Et</span>
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: BOOKINGS MANAGEMENT */}
        {activeTab === 'bookings' && (
          <div>
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Axtar: Ad, telefon, məkan..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-[#00f0ff]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
                {['bütün', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                      statusFilter === st
                        ? 'bg-[#00f0ff]/20 border border-[#00f0ff] text-[#00f0ff]'
                        : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    {st === 'bütün'
                      ? 'Bütün'
                      : st === 'pending'
                      ? 'Gözləyir'
                      : st === 'confirmed'
                      ? 'Təsdiqləndi'
                      : st === 'completed'
                      ? 'Tamamlandı'
                      : 'Ləğv Edildi'}
                  </button>
                ))}
              </div>
            </div>

            {/* Bookings List */}
            {bookingsLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Bronlar yüklənir...</p>
              </div>
            ) : bookingsError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{bookingsError}</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-600" />
                <p className="font-bold text-sm">Axtarışa uyğun müraciət tapılmadı.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((b) => {
                  const pkg = PACKAGES_DATA.find((p) => p.id === b.packageId);

                  return (
                    <div
                      key={b.id}
                      className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all relative overflow-hidden"
                    >
                      {/* Top Status Bar Accent */}
                      <div
                        className={`absolute top-0 left-0 right-0 h-1 ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-500'
                            : b.status === 'pending'
                            ? 'bg-amber-500'
                            : b.status === 'completed'
                            ? 'bg-[#00f0ff]'
                            : 'bg-red-500'
                        }`}
                      />

                      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        {/* Customer & Event Details */}
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-lg font-black text-white">{b.name}</h3>
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/5 border border-white/10 text-[#00f0ff]">
                              {b.eventType}
                            </span>
                            <span className="text-[10px] text-gray-500 font-mono">
                              {new Date(b.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-1.5 gap-x-6 text-xs text-gray-300 pt-1">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-[#a855f7]" />
                              <span>Tarix: <strong className="text-white">{b.eventDate}</strong></span>
                            </div>

                            <div className="flex items-center gap-2">
                              <Phone className="w-3.5 h-3.5 text-[#00f0ff]" />
                              <a href={`tel:${b.phone}`} className="hover:underline">{b.phone}</a>
                            </div>

                            <div className="flex items-center gap-2">
                              <Mail className="w-3.5 h-3.5 text-pink-400" />
                              <span>{b.email}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-red-400" />
                              <span>Məkan: <strong className="text-gray-200">{b.location || 'Bəlli deyil'}</strong></span>
                            </div>

                            <div className="flex items-center gap-2">
                              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Qonaqlar: {b.estimatedGuests}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <FileText className="w-3.5 h-3.5 text-amber-400" />
                              <span>Paket: <strong className="text-[#00f0ff]">{pkg ? pkg.name : b.packageId}</strong></span>
                            </div>
                          </div>

                          {(b.message || b.musicPreferences) && (
                            <div className="mt-3 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 space-y-1">
                              {b.musicPreferences && (
                                <p><strong className="text-gray-400">Musiqi Janrları:</strong> {b.musicPreferences}</p>
                              )}
                              {b.message && (
                                <p><strong className="text-gray-400">Xüsusi Qeyd:</strong> {b.message}</p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Status Control & Actions */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto border-t lg:border-t-0 border-white/10 pt-4 lg:pt-0">
                          {/* Status Selector */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
                              Status
                            </label>
                            <select
                              value={b.status}
                              onChange={(e) =>
                                updateBookingStatus(b.id, e.target.value as BookingRequest['status']).catch(
                                  (error) => {
                                    notifyDialog({
                                      title: 'Xəta',
                                      description:
                                        error instanceof Error ? error.message : 'Bron statusu yenilənərkən xəta baş verdi.',
                                    });
                                  }
                                )
                              }
                              className={`px-3 py-2 rounded-xl text-xs font-bold outline-none border ${
                                b.status === 'confirmed'
                                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                                  : b.status === 'pending'
                                  ? 'bg-amber-950/60 border-amber-500 text-amber-300'
                                  : b.status === 'completed'
                                  ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300'
                                  : 'bg-red-950/60 border-red-500 text-red-300'
                              }`}
                            >
                              <option value="pending" className="bg-[#090a10] text-amber-300">Gözləyir</option>
                              <option value="confirmed" className="bg-[#090a10] text-emerald-300">Təsdiqləndi</option>
                              <option value="completed" className="bg-[#090a10] text-cyan-300">Tamamlandı</option>
                              <option value="cancelled" className="bg-[#090a10] text-red-300">Ləğv Edildi</option>
                            </select>
                          </div>

                          {/* Quick WhatsApp Direct Button */}
                          <a
                            href={getClientWhatsAppUrl(b)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                            title="WhatsApp-da Müştəriyə Yaz"
                          >
                            <MessageCircle className="w-4 h-4 fill-emerald-400 text-black" />
                            <span>WhatsApp</span>
                          </a>

                          {/* Delete Button */}
                          <button
                            onClick={async () => {
                              const ok = await confirmDialog({
                                title: 'Müraciəti Sil',
                                description: `${b.name} müraciətini silmək istədiyinizdən əminsiniz?`,
                              });
                              if (ok) {
                                deleteBooking(b.id).catch((error) => {
                                  notifyDialog({
                                    title: 'Xəta',
                                    description: error instanceof Error ? error.message : 'Bron silinərkən xəta baş verdi.',
                                  });
                                });
                              }
                            }}
                            className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 transition-colors flex items-center justify-center"
                            title="Müraciəti Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PHOTO PORTFOLIO MANAGEMENT */}
        {activeTab === 'photos' && (
          <div>
            {photosLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Şəkillər yüklənir...</p>
              </div>
            ) : photosError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{photosError}</p>
              </div>
            ) : photos.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-600" />
                <p className="font-bold text-sm">Hələ heç bir şəkil əlavə edilməyib.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="glass-panel p-3 rounded-2xl border border-white/10 relative group overflow-hidden"
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-black/40">
                      <img
                        src={photo.imageUrl}
                        alt=""
                        className="w-full h-full object-cover"
                      />

                      <button
                        onClick={() => openEditPhoto(photo)}
                        className="absolute top-2 right-12 p-2 rounded-full bg-[#00f0ff]/90 text-black shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Şəkili Redaktə Et"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        onClick={async () => {
                          const ok = await confirmDialog({
                            title: 'Şəkli Sil',
                            description: 'Bu şəkili silmək istəyirsiniz?',
                          });
                          if (ok) {
                            deletePhoto(photo.id).catch((error) => {
                              notifyDialog({
                                title: 'Xəta',
                                description: error instanceof Error ? error.message : 'Şəkil silinərkən xəta baş verdi.',
                              });
                            });
                          }
                        }}
                        className="absolute top-2 right-2 p-2 rounded-full bg-red-600 text-white shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Şəkili Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: VIDEO PORTFOLIO MANAGEMENT */}
        {activeTab === 'videos' && (
          <div>
            {videosLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Videolar yüklənir...</p>
              </div>
            ) : videosError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{videosError}</p>
              </div>
            ) : videos.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <Video className="w-12 h-12 mx-auto mb-3 text-gray-600" />
                <p className="font-bold text-sm">Hələ heç bir video əlavə edilməyib.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    className="glass-panel p-4 rounded-2xl border border-white/10 relative group overflow-hidden"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black/40 mb-3">
                      <img
                        src={vid.thumbnail}
                        alt=""
                        className="w-full h-full object-cover"
                      />

                      <button
                        onClick={() => openEditVideo(vid)}
                        className="absolute top-2 right-12 p-2 rounded-full bg-[#00f0ff]/90 text-black shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Videosu Redaktə Et"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        onClick={async () => {
                          const ok = await confirmDialog({
                            title: 'Videonu Sil',
                            description: 'Bu videonu silmək istəyirsiniz?',
                          });
                          if (ok) {
                            deleteVideo(vid.id).catch((error) => {
                              notifyDialog({
                                title: 'Xəta',
                                description: error instanceof Error ? error.message : 'Video silinərkən xəta baş verdi.',
                              });
                            });
                          }
                        }}
                        className="absolute top-2 right-2 p-2 rounded-full bg-red-600 text-white shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Videosu Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="text-[10px] font-bold text-gray-400 uppercase">{vid.location}</span>
                    <p className="text-[11px] text-gray-400 font-mono mt-1">Müddət: {vid.duration}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: EQUIPMENT MANAGEMENT */}
        {activeTab === 'equipment' && (
          <div>
            {equipmentLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Avadanlıqlar yüklənir...</p>
              </div>
            ) : equipmentError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{equipmentError}</p>
              </div>
            ) : equipment.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <Cpu className="w-12 h-12 mx-auto mb-3 text-gray-600" />
                <p className="font-bold text-sm">Hələ heç bir avadanlıq əlavə edilməyib.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {equipment.map((item) => (
                  <div
                    key={item.id}
                    className="glass-panel p-3 rounded-2xl border border-white/10 relative group overflow-hidden"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black/40">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />

                      <button
                        onClick={() => openEditEquipment(item)}
                        className="absolute top-2 right-12 p-2 rounded-full bg-[#00f0ff]/90 text-black shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Avadanlığı Redaktə Et"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        onClick={async () => {
                          const ok = await confirmDialog({
                            title: 'Avadanlığı Sil',
                            description: 'Bu avadanlığı silmək istəyirsiniz?',
                          });
                          if (ok) {
                            deleteEquipment(item.id).catch((error) => {
                              notifyDialog({
                                title: 'Xəta',
                                description: error instanceof Error ? error.message : 'Avadanlıq silinərkən xəta baş verdi.',
                              });
                            });
                          }
                        }}
                        className="absolute top-2 right-2 p-2 rounded-full bg-red-600 text-white shadow-lg opacity-80 hover:opacity-100 hover:scale-110 transition-all"
                        title="Avadanlığı Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs font-bold text-white mt-2 px-1 truncate">{item.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: PACKAGES MANAGEMENT */}
        {activeTab === 'packages' && (
          <div>
            {packagesLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Paketlər yüklənir...</p>
              </div>
            ) : packagesError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-12 h-12 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{packagesError}</p>
              </div>
            ) : sortedPackages.length === 0 ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <PackageIcon className="w-12 h-12 mx-auto mb-3 text-gray-600" />
                <p className="font-bold text-sm">Hələ heç bir paket əlavə edilməyib.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedPackages.map((pkg, idx) => (
                  <div
                    key={pkg.id}
                    className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all relative overflow-hidden"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 ${pkg.popular ? 'bg-amber-400' : 'bg-white/10'}`} />

                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-lg font-black text-white">{pkg.name}</h3>
                          {pkg.category && (
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/5 border border-white/10 text-amber-300">
                              {pkg.category}
                            </span>
                          )}
                          {pkg.popular && (
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center gap-1.5">
                              <Star className="w-3 h-3 fill-amber-300" />
                              <span>Populyar</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-gray-400">{pkg.subtitle}</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-1.5 gap-x-6 text-xs text-gray-300 pt-1">
                          <div className="flex items-center gap-2">
                            <span>Qiymət: <strong className="text-white">{pkg.startingPrice} AZN</strong></span>
                          </div>
                          {pkg.durationHours !== undefined && pkg.durationHours !== null && (
                            <div className="flex items-center gap-2">
                              <span>Müddət: <strong className="text-white">{pkg.durationHours} saat</strong></span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span>Xüsusiyyətlər: <strong className="text-white">{pkg.features.length}</strong></span>
                          </div>
                        </div>

                        <p className="text-xs text-gray-400 pt-1">
                          <strong className="text-gray-300">İdeal Üçün:</strong> {pkg.idealFor}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 w-full lg:w-auto border-t lg:border-t-0 border-white/10 pt-4 lg:pt-0">
                        {/* Reorder */}
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => movePackage(pkg, 'up')}
                            disabled={idx === 0}
                            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            title="Yuxarı Daşı"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => movePackage(pkg, 'down')}
                            disabled={idx === sortedPackages.length - 1}
                            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            title="Aşağı Daşı"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Popular Toggle */}
                        <button
                          onClick={() => togglePackagePopular(pkg)}
                          className={`p-2.5 rounded-xl border transition-colors flex items-center justify-center ${
                            pkg.popular
                              ? 'bg-amber-400/20 border-amber-400/40 text-amber-300 hover:bg-amber-400/30'
                              : 'bg-white/5 border-white/10 text-gray-400 hover:text-amber-300'
                          }`}
                          title={pkg.popular ? 'Populyar Statusunu Ləğv Et' : 'Populyar Kimi Qeyd Et'}
                        >
                          <Star className={`w-4 h-4 ${pkg.popular ? 'fill-amber-300' : ''}`} />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => openEditPackage(pkg)}
                          className="p-2.5 rounded-xl bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-[#00f0ff] transition-colors flex items-center justify-center"
                          title="Paketi Redaktə Et"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={async () => {
                            const ok = await confirmDialog({
                              title: 'Paketi Sil',
                              description: `"${pkg.name}" paketini silmək istədiyinizdən əminsiniz?`,
                            });
                            if (ok) {
                              deletePackage(pkg.id).catch((error) => {
                                notifyDialog({
                                  title: 'Xəta',
                                  description: error instanceof Error ? error.message : 'Paket silinərkən xəta baş verdi.',
                                });
                              });
                            }
                          }}
                          className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 transition-colors flex items-center justify-center"
                          title="Paketi Sil"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL: ADD MANUAL BOOKING */}
      <AnimatePresence>
        {showAddBookingModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Yeni Şifahi Bron Əlavə Et</h3>
                <button onClick={() => setShowAddBookingModal(false)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Müştəri Ad Soyad *</label>
                  <input
                    type="text"
                    required
                    value={newBookingData.name}
                    onChange={(e) => setNewBookingData({ ...newBookingData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Telefon *</label>
                    <input
                      type="tel"
                      required
                      value={newBookingData.phone}
                      onChange={(e) => setNewBookingData({ ...newBookingData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Tədbir Tarixi *</label>
                    <input
                      type="date"
                      required
                      value={newBookingData.eventDate}
                      onChange={(e) => setNewBookingData({ ...newBookingData, eventDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Kateqoriya</label>
                    <select
                      value={newBookingData.eventType}
                      onChange={(e) => setNewBookingData({ ...newBookingData, eventType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none"
                    >
                      <option value="Toy Ziyafəti" className="bg-[#090a10]">Toy Ziyafəti</option>
                      <option value="Nişan Mərasimi" className="bg-[#090a10]">Nişan Mərasimi</option>
                      <option value="Ad Günü" className="bg-[#090a10]">Ad Günü</option>
                      <option value="Korporativ" className="bg-[#090a10]">Korporativ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Məkan</label>
                    <input
                      type="text"
                      placeholder="məsələn: Bakı, Qala Restoranı"
                      value={newBookingData.location}
                      onChange={(e) => setNewBookingData({ ...newBookingData, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Qeyd / Təfərrüat</label>
                  <textarea
                    rows={2}
                    value={newBookingData.message}
                    onChange={(e) => setNewBookingData({ ...newBookingData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  BRONU YADDA SAXLA
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD PHOTO */}
      <AnimatePresence>
        {showAddPhotoModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Yeni Foto Portfolio Yüklə</h3>
                <button onClick={() => setShowAddPhotoModal(false)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddPhotoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Şəkil URL və ya Kompüterdən Seçin *</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newPhoto.imageUrl}
                    onChange={(e) => setNewPhoto({ ...newPhoto, imageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-[#a855f7] mb-2"
                  />
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">və ya fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00f0ff]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, (url, file) => setNewPhoto((prev) => ({ ...prev, imageUrl: url, imageFile: file })))}
                      />
                    </label>
                  </div>
                </div>

                {newPhoto.imageUrl && (
                  <div className="p-2 rounded-xl border border-white/10 bg-black/40">
                    <p className="text-[10px] text-gray-400 mb-1">Önbaxış:</p>
                    <img src={newPhoto.imageUrl} alt="Preview" className="h-32 object-cover rounded-lg mx-auto" />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#a855f7] hover:bg-[#a855f7]/80 text-white font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  ŞƏKİLİ PORTFOLİOYA ƏLAVƏ ET
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD VIDEO */}
      <AnimatePresence>
        {showAddVideoModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Yeni Video Əlavə Et</h3>
                <button onClick={() => setShowAddVideoModal(false)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddVideoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Məkan</label>
                  <input
                    type="text"
                    placeholder="məsələn: Bakı, Sea Breeze"
                    value={newVideo.location}
                    onChange={(e) => setNewVideo({ ...newVideo, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-[#ff0055]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Video Faylı *</label>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">
                      {newVideo.videoFile ? newVideo.videoFile.name : 'video faylı seçin:'}
                    </span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#ff0055]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        required
                        accept="video/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setNewVideo((prev) => ({ ...prev, videoFile: file }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Thumbnail Cover Şəkli</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newVideo.thumbnail}
                    onChange={(e) => setNewVideo({ ...newVideo, thumbnail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-[#ff0055] mb-2"
                  />
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">və ya fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00f0ff]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, (url, file) => setNewVideo((prev) => ({ ...prev, thumbnail: url, thumbnailFile: file })))}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  VİDEONU PORTFOLİOYA ƏLAVƏ ET
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: EDIT PHOTO */}
      <AnimatePresence>
        {editingPhoto && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Şəkili Redaktə Et</h3>
                <button onClick={() => setEditingPhoto(null)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditPhotoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Mövcud Şəkil</label>
                  <div className="p-2 rounded-xl border border-white/10 bg-black/40 mb-2">
                    <img
                      src={editPhotoForm.imageFile ? URL.createObjectURL(editPhotoForm.imageFile) : editingPhoto.imageUrl}
                      alt="Önbaxış"
                      className="h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">şəkili dəyişmək üçün fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00f0ff]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setEditPhotoForm((prev) => ({ ...prev, imageFile: file }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#00f0ff] hover:bg-[#00f0ff]/80 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  DƏYİŞİKLİKLƏRİ YADDA SAXLA
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: EDIT VIDEO */}
      <AnimatePresence>
        {editingVideo && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Videonu Redaktə Et</h3>
                <button onClick={() => setEditingVideo(null)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditVideoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Mövcud Video Faylı</label>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">
                      {editVideoForm.videoFile ? editVideoForm.videoFile.name : 'videonu dəyişmək üçün fayl seçin:'}
                    </span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00f0ff]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setEditVideoForm((prev) => ({ ...prev, videoFile: file }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Mövcud Thumbnail</label>
                  <div className="p-2 rounded-xl border border-white/10 bg-black/40 mb-2">
                    <img
                      src={
                        editVideoForm.thumbnailFile
                          ? URL.createObjectURL(editVideoForm.thumbnailFile)
                          : editingVideo.thumbnail
                      }
                      alt="Önbaxış"
                      className="h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">thumbnail-i dəyişmək üçün fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00f0ff]" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setEditVideoForm((prev) => ({ ...prev, thumbnailFile: file }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#00f0ff] hover:bg-[#00f0ff]/80 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  DƏYİŞİKLİKLƏRİ YADDA SAXLA
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD EQUIPMENT */}
      <AnimatePresence>
        {showAddEquipmentModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Yeni Avadanlıq Əlavə Et</h3>
                <button onClick={() => setShowAddEquipmentModal(false)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddEquipmentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Avadanlıq Adı *</label>
                  <input
                    type="text"
                    required
                    placeholder="məsələn: Pioneer CDJ-3000"
                    value={newEquipment.name}
                    onChange={(e) => setNewEquipment({ ...newEquipment, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Şəkil URL və ya Kompüterdən Seçin *</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newEquipment.imageUrl}
                    onChange={(e) => setNewEquipment({ ...newEquipment, imageUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-500 mb-2"
                  />
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">və ya fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, (url, file) => setNewEquipment((prev) => ({ ...prev, imageUrl: url, imageFile: file })))}
                      />
                    </label>
                  </div>
                </div>

                {newEquipment.imageUrl && (
                  <div className="p-2 rounded-xl border border-white/10 bg-black/40">
                    <p className="text-[10px] text-gray-400 mb-1">Önbaxış:</p>
                    <img src={newEquipment.imageUrl} alt="Preview" className="h-32 object-cover rounded-lg mx-auto" />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  AVADANLIĞI ƏLAVƏ ET
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: EDIT EQUIPMENT */}
      <AnimatePresence>
        {editingEquipment && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Avadanlığı Redaktə Et</h3>
                <button onClick={() => setEditingEquipment(null)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditEquipmentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Avadanlıq Adı *</label>
                  <input
                    type="text"
                    required
                    value={editEquipmentForm.name}
                    onChange={(e) => setEditEquipmentForm({ ...editEquipmentForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Mövcud Şəkil</label>
                  <div className="p-2 rounded-xl border border-white/10 bg-black/40 mb-2">
                    <img
                      src={editEquipmentForm.imageFile ? URL.createObjectURL(editEquipmentForm.imageFile) : editingEquipment.imageUrl}
                      alt="Önbaxış"
                      className="h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-dashed border-white/20">
                    <span className="text-xs text-gray-400">şəkili dəyişmək üçün fayl seçin:</span>
                    <label className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Faylı Seçin</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setEditEquipmentForm((prev) => ({ ...prev, imageFile: file }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  DƏYİŞİKLİKLƏRİ YADDA SAXLA
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: ADD PACKAGE */}
      <AnimatePresence>
        {showAddPackageModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Yeni Paket Əlavə Et</h3>
                <button onClick={() => setShowAddPackageModal(false)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddPackageSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Paket Adı *</label>
                  <input
                    type="text"
                    required
                    placeholder="məsələn: 🥇 Premium Paket"
                    value={newPackage.name}
                    onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Alt Başlıq *</label>
                  <input
                    type="text"
                    required
                    placeholder="məsələn: Peşəkar DJ & İşıq Şousu"
                    value={newPackage.subtitle}
                    onChange={(e) => setNewPackage({ ...newPackage, subtitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Kateqoriya</label>
                    <select
                      value={newPackage.category}
                      onChange={(e) => setNewPackage({ ...newPackage, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none"
                    >
                      {PACKAGE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#090a10]">{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Başlanğıc Qiymət (AZN) *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={newPackage.startingPrice}
                      onChange={(e) => setNewPackage({ ...newPackage, startingPrice: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Müddət (saat)</label>
                    <input
                      type="number"
                      min={0}
                      value={newPackage.durationHours}
                      onChange={(e) => setNewPackage({ ...newPackage, durationHours: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 cursor-pointer w-full">
                      <input
                        type="checkbox"
                        checked={newPackage.popular}
                        onChange={(e) => setNewPackage({ ...newPackage, popular: e.target.checked })}
                        className="accent-amber-400"
                      />
                      <span>Populyar Paket Kimi Qeyd Et</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">İdeal Olduğu Tədbir *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="məsələn: Toy Ziyafətləri və Böyük Məclislər"
                    value={newPackage.idealFor}
                    onChange={(e) => setNewPackage({ ...newPackage, idealFor: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Xüsusiyyətlər (hər sətirdə bir) *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder={'Peşəkar DJ xidməti\nSəs və işıq sistemi\n...'}
                    value={newPackage.featuresText}
                    onChange={(e) => setNewPackage({ ...newPackage, featuresText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Hədiyyələr (hər sətirdə bir)</label>
                  <textarea
                    rows={2}
                    placeholder={'Pul atan tapançası\nXüsusi eynəklər'}
                    value={newPackage.giftsText}
                    onChange={(e) => setNewPackage({ ...newPackage, giftsText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Daxil Olmayanlar (hər sətirdə bir)</label>
                  <textarea
                    rows={2}
                    value={newPackage.notIncludedText}
                    onChange={(e) => setNewPackage({ ...newPackage, notIncludedText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  PAKETİ ƏLAVƏ ET
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: EDIT PACKAGE */}
      <AnimatePresence>
        {editingPackage && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-white uppercase">Paketi Redaktə Et</h3>
                <button onClick={() => setEditingPackage(null)} className="p-2 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditPackageSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Paket Adı *</label>
                  <input
                    type="text"
                    required
                    value={editPackageForm.name}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Alt Başlıq *</label>
                  <input
                    type="text"
                    required
                    value={editPackageForm.subtitle}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, subtitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Kateqoriya</label>
                    <select
                      value={editPackageForm.category}
                      onChange={(e) => setEditPackageForm({ ...editPackageForm, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none"
                    >
                      {PACKAGE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#090a10]">{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Başlanğıc Qiymət (AZN) *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={editPackageForm.startingPrice}
                      onChange={(e) => setEditPackageForm({ ...editPackageForm, startingPrice: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Müddət (saat)</label>
                    <input
                      type="number"
                      min={0}
                      value={editPackageForm.durationHours}
                      onChange={(e) => setEditPackageForm({ ...editPackageForm, durationHours: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 cursor-pointer w-full">
                      <input
                        type="checkbox"
                        checked={editPackageForm.popular}
                        onChange={(e) => setEditPackageForm({ ...editPackageForm, popular: e.target.checked })}
                        className="accent-amber-400"
                      />
                      <span>Populyar Paket Kimi Qeyd Et</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">İdeal Olduğu Tədbir *</label>
                  <textarea
                    required
                    rows={2}
                    value={editPackageForm.idealFor}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, idealFor: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Xüsusiyyətlər (hər sətirdə bir) *</label>
                  <textarea
                    required
                    rows={4}
                    value={editPackageForm.featuresText}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, featuresText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Hədiyyələr (hər sətirdə bir)</label>
                  <textarea
                    rows={2}
                    value={editPackageForm.giftsText}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, giftsText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">Daxil Olmayanlar (hər sətirdə bir)</label>
                  <textarea
                    rows={2}
                    value={editPackageForm.notIncludedText}
                    onChange={(e) => setEditPackageForm({ ...editPackageForm, notIncludedText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  DƏYİŞİKLİKLƏRİ YADDA SAXLA
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {confirmModal}
    </div>
  );
};
