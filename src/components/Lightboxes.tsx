import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Play, Disc3 } from 'lucide-react';
import { VideoPortfolioItem, PhotoPortfolioItem } from '../types';

interface VideoLightboxProps {
  video: VideoPortfolioItem | null;
  onClose: () => void;
}

interface PhotoLightboxProps {
  photo: PhotoPortfolioItem | null;
  photosList: PhotoPortfolioItem[];
  onClose: () => void;
  onSelectPhoto: (p: PhotoPortfolioItem) => void;
}

export const VideoLightbox: React.FC<VideoLightboxProps> = ({ video, onClose }) => {
  if (!video) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="glass-panel max-w-4xl w-full rounded-3xl overflow-hidden border border-white/20 relative"
        >
          {/* Top Bar */}
          <div className="p-4 bg-black/60 border-b border-white/10 flex items-center justify-end">
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-[#ff0055]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Container */}
          <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
            {video.videoUrl ? (
              <video
                src={video.videoUrl}
                poster={video.thumbnail}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            ) : (
              <img
                src={video.thumbnail}
                alt=""
                className="w-full h-full object-cover filter brightness-75"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  photosList,
  onClose,
  onSelectPhoto,
}) => {
  if (!photo) return null;

  const currentIndex = photosList.findIndex((p) => p.id === photo.id);

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + photosList.length) % photosList.length;
    onSelectPhoto(photosList[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % photosList.length;
    onSelectPhoto(photosList[nextIdx]);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-5xl w-full flex flex-col items-center justify-center"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-[#ff0055] transition-colors"
            title="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#00f0ff] hover:text-black transition-all z-10"
            title="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#00f0ff] hover:text-black transition-all z-10"
            title="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div className="glass-panel p-2 rounded-3xl border border-white/20 overflow-hidden max-h-[80vh] flex flex-col items-center">
            <img
              src={photo.imageUrl}
              alt=""
              className="max-h-[65vh] w-auto object-contain rounded-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
