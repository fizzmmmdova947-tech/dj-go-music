import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  BookingRequest,
  BookingFormData,
  PhotoPortfolioItem,
  VideoPortfolioItem,
  EquipmentItem,
  PackageItem,
  CreatePhotoPayload,
  UpdatePhotoPayload,
  CreateVideoPayload,
  UpdateVideoPayload,
  CreateEquipmentPayload,
  UpdateEquipmentPayload,
  CreatePackagePayload,
  UpdatePackagePayload,
} from '../types';
import { bookingService } from '../services/booking.service';
import { galleryService } from '../services/gallery.service';
import { portfolioService } from '../services/portfolio.service';
import { equipmentService } from '../services/equipment.service';
import { packageService } from '../services/package.service';

interface AppContextType {
  bookings: BookingRequest[];
  bookingsLoading: boolean;
  bookingsError: string | null;
  photos: PhotoPortfolioItem[];
  videos: VideoPortfolioItem[];
  photosLoading: boolean;
  photosError: string | null;
  videosLoading: boolean;
  videosError: string | null;
  equipment: EquipmentItem[];
  equipmentLoading: boolean;
  equipmentError: string | null;
  packages: PackageItem[];
  packagesLoading: boolean;
  packagesError: string | null;
  isAdminLoggedIn: boolean;
  addBooking: (formData: BookingFormData) => Promise<void>;
  updateBookingStatus: (id: string, status: BookingRequest['status'], notes?: string) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  addPhoto: (photo: CreatePhotoPayload) => Promise<void>;
  updatePhoto: (id: string, photo: UpdatePhotoPayload) => Promise<void>;
  deletePhoto: (id: string) => Promise<void>;
  addVideo: (video: CreateVideoPayload) => Promise<void>;
  updateVideo: (id: string, video: UpdateVideoPayload) => Promise<void>;
  deleteVideo: (id: string) => Promise<void>;
  addEquipment: (equipment: CreateEquipmentPayload) => Promise<void>;
  updateEquipment: (id: string, equipment: UpdateEquipmentPayload) => Promise<void>;
  deleteEquipment: (id: string) => Promise<void>;
  addPackage: (pkg: CreatePackagePayload) => Promise<void>;
  updatePackage: (id: string, pkg: UpdatePackagePayload) => Promise<void>;
  deletePackage: (id: string) => Promise<void>;
  refetchBookings: () => Promise<void>;
  refetchPhotos: () => Promise<void>;
  refetchVideos: () => Promise<void>;
  refetchEquipment: () => Promise<void>;
  refetchPackages: () => Promise<void>;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  resetAllData: () => void;
}

const extractErrorMessage = (error: unknown, fallback: string): string => {
  if (
    error &&
    typeof error === 'object' &&
    'response' in error &&
    (error as { response?: { data?: { message?: string } } }).response?.data?.message
  ) {
    return (error as { response: { data: { message: string } } }).response.data.message;
  }
  return fallback;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Bookings, photos & videos are all sourced from the Laravel API (not localStorage).
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState<boolean>(true);
  const [bookingsError, setBookingsError] = useState<string | null>(null);

  const [photos, setPhotos] = useState<PhotoPortfolioItem[]>([]);
  const [photosLoading, setPhotosLoading] = useState<boolean>(true);
  const [photosError, setPhotosError] = useState<string | null>(null);

  const [videos, setVideos] = useState<VideoPortfolioItem[]>([]);
  const [videosLoading, setVideosLoading] = useState<boolean>(true);
  const [videosError, setVideosError] = useState<string | null>(null);

  const [equipment, setEquipment] = useState<EquipmentItem[]>([]);
  const [equipmentLoading, setEquipmentLoading] = useState<boolean>(true);
  const [equipmentError, setEquipmentError] = useState<string | null>(null);

  // Packages default to an empty array (not PACKAGES_DATA) so Packages.tsx
  // can tell "not loaded yet / failed" apart from "loaded, use this" and
  // fall back to the bundled static data itself.
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [packagesLoading, setPackagesLoading] = useState<boolean>(true);
  const [packagesError, setPackagesError] = useState<string | null>(null);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('dj_admin_auth') === 'true';
  });

  const refetchBookings = useCallback(async () => {
    setBookingsLoading(true);
    setBookingsError(null);
    try {
      const data = await bookingService.getBookings();
      setBookings(data);
    } catch (error) {
      setBookingsError(extractErrorMessage(error, 'Bronlar yüklənərkən xəta baş verdi.'));
    } finally {
      setBookingsLoading(false);
    }
  }, []);

  const refetchPhotos = useCallback(async () => {
    setPhotosLoading(true);
    setPhotosError(null);
    try {
      const data = await galleryService.getPhotos();
      setPhotos(data);
    } catch (error) {
      setPhotosError(extractErrorMessage(error, 'Şəkillər yüklənərkən xəta baş verdi.'));
    } finally {
      setPhotosLoading(false);
    }
  }, []);

  const refetchVideos = useCallback(async () => {
    setVideosLoading(true);
    setVideosError(null);
    try {
      const data = await portfolioService.getVideos();
      setVideos(data);
    } catch (error) {
      setVideosError(extractErrorMessage(error, 'Videolar yüklənərkən xəta baş verdi.'));
    } finally {
      setVideosLoading(false);
    }
  }, []);

  const refetchEquipment = useCallback(async () => {
    setEquipmentLoading(true);
    setEquipmentError(null);
    try {
      const data = await equipmentService.getEquipment();
      setEquipment(data);
    } catch (error) {
      setEquipmentError(extractErrorMessage(error, 'Avadanlıqlar yüklənərkən xəta baş verdi.'));
    } finally {
      setEquipmentLoading(false);
    }
  }, []);

  const refetchPackages = useCallback(async () => {
    setPackagesLoading(true);
    setPackagesError(null);
    try {
      const data = await packageService.getPackages();
      setPackages(data);
    } catch (error) {
      // Packages.tsx falls back to PACKAGES_DATA whenever `packages` is
      // empty, so this error is surfaced here for future admin-facing UI
      // but never blocks or blanks out the live section.
      setPackagesError(extractErrorMessage(error, 'Paketlər yüklənərkən xəta baş verdi.'));
    } finally {
      setPackagesLoading(false);
    }
  }, []);

  useEffect(() => {
    refetchBookings();
  }, [refetchBookings]);

  useEffect(() => {
    refetchPhotos();
  }, [refetchPhotos]);

  useEffect(() => {
    refetchVideos();
  }, [refetchVideos]);

  useEffect(() => {
    refetchEquipment();
  }, [refetchEquipment]);

  useEffect(() => {
    refetchPackages();
  }, [refetchPackages]);

  useEffect(() => {
    localStorage.setItem('dj_admin_auth', isAdminLoggedIn ? 'true' : 'false');
  }, [isAdminLoggedIn]);

  // Actions
  const addBooking = async (formData: BookingFormData) => {
    setBookingsError(null);
    try {
      const newBooking = await bookingService.createBooking(formData);
      setBookings((prev) => [newBooking, ...prev]);
    } catch (error) {
      const message = extractErrorMessage(error, 'Bron əlavə edilərkən xəta baş verdi.');
      setBookingsError(message);
      throw new Error(message);
    }
  };

  const updateBookingStatus = async (id: string, status: BookingRequest['status'], notes?: string) => {
    setBookingsError(null);
    try {
      const updated = await bookingService.updateBookingStatus(id, { status, notes });
      setBookings((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      const message = extractErrorMessage(error, 'Bron statusu yenilənərkən xəta baş verdi.');
      setBookingsError(message);
      throw new Error(message);
    }
  };

  const deleteBooking = async (id: string) => {
    setBookingsError(null);
    try {
      await bookingService.deleteBooking(id);
      setBookings((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const message = extractErrorMessage(error, 'Bron silinərkən xəta baş verdi.');
      setBookingsError(message);
      throw new Error(message);
    }
  };

  const addPhoto = async (photoData: CreatePhotoPayload) => {
    setPhotosError(null);
    try {
      const newPhoto = await galleryService.createPhoto(photoData);
      setPhotos((prev) => [newPhoto, ...prev]);
    } catch (error) {
      const message = extractErrorMessage(error, 'Şəkil əlavə edilərkən xəta baş verdi.');
      setPhotosError(message);
      throw new Error(message);
    }
  };

  const updatePhoto = async (id: string, photoData: UpdatePhotoPayload) => {
    setPhotosError(null);
    try {
      const updated = await galleryService.updatePhoto(id, photoData);
      setPhotos((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      const message = extractErrorMessage(error, 'Şəkil yenilənərkən xəta baş verdi.');
      setPhotosError(message);
      throw new Error(message);
    }
  };

  const deletePhoto = async (id: string) => {
    setPhotosError(null);
    try {
      await galleryService.deletePhoto(id);
      setPhotos((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const message = extractErrorMessage(error, 'Şəkil silinərkən xəta baş verdi.');
      setPhotosError(message);
      throw new Error(message);
    }
  };

  const addVideo = async (videoData: CreateVideoPayload) => {
    setVideosError(null);
    try {
      const newVideo = await portfolioService.createVideo(videoData);
      setVideos((prev) => [newVideo, ...prev]);
    } catch (error) {
      const message = extractErrorMessage(error, 'Video əlavə edilərkən xəta baş verdi.');
      setVideosError(message);
      throw new Error(message);
    }
  };

  const updateVideo = async (id: string, videoData: UpdateVideoPayload) => {
    setVideosError(null);
    try {
      const updated = await portfolioService.updateVideo(id, videoData);
      setVideos((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      const message = extractErrorMessage(error, 'Video yenilənərkən xəta baş verdi.');
      setVideosError(message);
      throw new Error(message);
    }
  };

  const deleteVideo = async (id: string) => {
    setVideosError(null);
    try {
      await portfolioService.deleteVideo(id);
      setVideos((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const message = extractErrorMessage(error, 'Video silinərkən xəta baş verdi.');
      setVideosError(message);
      throw new Error(message);
    }
  };

  const addEquipment = async (equipmentData: CreateEquipmentPayload) => {
    setEquipmentError(null);
    try {
      const newEquipment = await equipmentService.createEquipment(equipmentData);
      setEquipment((prev) => [newEquipment, ...prev]);
    } catch (error) {
      const message = extractErrorMessage(error, 'Avadanlıq əlavə edilərkən xəta baş verdi.');
      setEquipmentError(message);
      throw new Error(message);
    }
  };

  const updateEquipment = async (id: string, equipmentData: UpdateEquipmentPayload) => {
    setEquipmentError(null);
    try {
      const updated = await equipmentService.updateEquipment(id, equipmentData);
      setEquipment((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      const message = extractErrorMessage(error, 'Avadanlıq yenilənərkən xəta baş verdi.');
      setEquipmentError(message);
      throw new Error(message);
    }
  };

  const deleteEquipment = async (id: string) => {
    setEquipmentError(null);
    try {
      await equipmentService.deleteEquipment(id);
      setEquipment((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const message = extractErrorMessage(error, 'Avadanlıq silinərkən xəta baş verdi.');
      setEquipmentError(message);
      throw new Error(message);
    }
  };

  const addPackage = async (packageData: CreatePackagePayload) => {
    setPackagesError(null);
    try {
      const newPackage = await packageService.createPackage(packageData);
      setPackages((prev) => [...prev, newPackage]);
    } catch (error) {
      const message = extractErrorMessage(error, 'Paket əlavə edilərkən xəta baş verdi.');
      setPackagesError(message);
      throw new Error(message);
    }
  };

  const updatePackage = async (id: string, packageData: UpdatePackagePayload) => {
    setPackagesError(null);
    try {
      const updated = await packageService.updatePackage(id, packageData);
      setPackages((prev) => prev.map((item) => (item.id === id ? updated : item)));
    } catch (error) {
      const message = extractErrorMessage(error, 'Paket yenilənərkən xəta baş verdi.');
      setPackagesError(message);
      throw new Error(message);
    }
  };

  const deletePackage = async (id: string) => {
    setPackagesError(null);
    try {
      await packageService.deletePackage(id);
      setPackages((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      const message = extractErrorMessage(error, 'Paket silinərkən xəta baş verdi.');
      setPackagesError(message);
      throw new Error(message);
    }
  };

  const loginAdmin = (pin: string) => {
    if (pin === 'admin' || pin === 'admin123' || pin === '1234') {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
  };

  const resetAllData = () => {
    // Bookings/photos/videos are all server-owned (Laravel API) now, so
    // "reset" re-fetches the current server state instead of restoring
    // bundled mock data.
    refetchBookings();
    refetchPhotos();
    refetchVideos();
    refetchEquipment();
    refetchPackages();
  };

  return (
    <AppContext.Provider
      value={{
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
        refetchBookings,
        refetchPhotos,
        refetchVideos,
        refetchEquipment,
        refetchPackages,
        loginAdmin,
        logoutAdmin,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
