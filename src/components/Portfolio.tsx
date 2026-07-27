import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Camera, Film, RefreshCw, XCircle } from 'lucide-react';
import { VideoPortfolioItem, PhotoPortfolioItem } from '../types';
import { VideoLightbox, PhotoLightbox } from './Lightboxes';
import { useAppContext } from '../context/AppContext';

export const Portfolio: React.FC = () => {
  const { photos, videos, photosLoading, photosError, videosLoading, videosError } = useAppContext();

  const [activeTab, setActiveTab] = useState<'videos' | 'photos'>('videos');

  const [selectedVideo, setSelectedVideo] = useState<VideoPortfolioItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoPortfolioItem | null>(null);

  return (
    <section id="portfolio" className="py-24 relative bg-[#06070a] overflow-hidden">
      {/* Glow background accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff0055]/10 border border-[#ff0055]/30 text-xs font-bold text-[#ff0055] uppercase tracking-widest mb-3">
            <Film className="w-3.5 h-3.5" /> Canlı Kadrolar
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Canlı Çıxış <span className="gradient-text-animated">Portfoliosu</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4">
            Festival yazıları, romantik toy ilk rəqsləri, coşğulu qonaqlar və peşəkar səhnə avadanlıqlarını kəşf edin.
          </p>
        </div>

        {/* TWO Main Tabs Toggle (VIDEOS / PHOTOS) */}
        <div className="flex justify-center mb-12">
          <div className="p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-2">
            <button
              onClick={() => setActiveTab('videos')}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2.5 transition-all duration-300 relative ${
                activeTab === 'videos'
                  ? 'text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {activeTab === 'videos' && (
                <motion.div
                  layoutId="activePortfolioTab"
                  className="absolute inset-0 bg-gradient-to-r from-[#00f0ff] to-[#a855f7] rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Film className="w-4 h-4 relative z-10" />
              <span className="relative z-10">VİDEOLAR</span>
            </button>

            <button
              onClick={() => setActiveTab('photos')}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2.5 transition-all duration-300 relative ${
                activeTab === 'photos'
                  ? 'text-black shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {activeTab === 'photos' && (
                <motion.div
                  layoutId="activePortfolioTab"
                  className="absolute inset-0 bg-gradient-to-r from-[#a855f7] to-[#ff0055] rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Camera className="w-4 h-4 relative z-10" />
              <span className="relative z-10">FOTOLAR</span>
            </button>
          </div>
        </div>

        {/* TAB 1: VIDEOS GRID */}
        {activeTab === 'videos' && videosLoading && (
          <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
            <RefreshCw className="w-10 h-10 mx-auto mb-3 text-gray-600 animate-spin" />
            <p className="font-bold text-sm">Videolar yüklənir...</p>
          </div>
        )}

        {activeTab === 'videos' && !videosLoading && videosError && (
          <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
            <XCircle className="w-10 h-10 mx-auto mb-3 text-red-400" />
            <p className="font-bold text-sm">{videosError}</p>
          </div>
        )}

        {activeTab === 'videos' && !videosLoading && !videosError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {videos.map((video) => (
              <div
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className="glass-panel p-3 rounded-3xl border border-white/10 hover:border-[#00f0ff]/50 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#0d0e17]">
                  <img
                    src={video.thumbnail}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                  {/* Pulsing Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00f0ff] to-[#a855f7] p-[1px] shadow-[0_0_30px_rgba(0,240,255,0.6)] group-hover:scale-125 transition-transform duration-300">
                      <div className="w-full h-full rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center">
                        <Play className="w-6 h-6 fill-current text-[#00f0ff] ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 2: PHOTOS MASONRY GALLERY */}
        {activeTab === 'photos' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Photos Masonry Grid */}
            {photosLoading ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-white/10 text-gray-400">
                <RefreshCw className="w-10 h-10 mx-auto mb-3 text-gray-600 animate-spin" />
                <p className="font-bold text-sm">Şəkillər yüklənir...</p>
              </div>
            ) : photosError ? (
              <div className="glass-panel p-12 text-center rounded-3xl border border-red-500/30 text-red-300">
                <XCircle className="w-10 h-10 mx-auto mb-3 text-red-400" />
                <p className="font-bold text-sm">{photosError}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    onClick={() => setSelectedPhoto(photo)}
                    className="glass-panel p-2 rounded-3xl border border-white/10 hover:border-[#a855f7]/50 transition-all duration-300 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="relative aspect-square sm:aspect-auto sm:h-72 rounded-2xl overflow-hidden bg-[#0d0e17]">
                      <img
                        src={photo.imageUrl}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Lightbox Modals */}
      <VideoLightbox video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      <PhotoLightbox
        photo={selectedPhoto}
        photosList={photos}
        onClose={() => setSelectedPhoto(null)}
        onSelectPhoto={(p) => setSelectedPhoto(p)}
      />
    </section>
  );
};
