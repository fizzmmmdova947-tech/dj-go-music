export interface PhotoPortfolioItem {
  id: string;
  imageUrl: string;
  aspectRatio?: 'square' | 'tall' | 'wide';
}

// The Laravel API stores photos as an uploaded file, so creating/updating a
// photo sends a real File (multipart/form-data) rather than an imageUrl string.
// title/category/caption are no longer collected from the frontend, but the
// backend still requires title/category, so the API layer sends fixed defaults.
export interface CreatePhotoPayload {
  image: File;
}

export type UpdatePhotoPayload = Partial<Omit<CreatePhotoPayload, 'image'>> & { image?: File };
