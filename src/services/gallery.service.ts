import * as galleryApi from '../api/gallery';

// Thin wrapper around src/api/gallery.ts. Components must go through this
// service layer rather than importing src/api directly.
export const galleryService = {
  getPhotos: galleryApi.getPhotos,
  getPhoto: galleryApi.getPhoto,
  createPhoto: galleryApi.createPhoto,
  updatePhoto: galleryApi.updatePhoto,
  deletePhoto: galleryApi.deletePhoto,
};
