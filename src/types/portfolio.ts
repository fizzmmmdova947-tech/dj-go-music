export interface VideoPortfolioItem {
  id: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  views: string;
  location: string;
}

// The Laravel API stores both the thumbnail and the video as uploaded files.
// title/category are no longer collected from the frontend, but the backend
// still requires title/category, so the API layer sends fixed defaults.
export interface CreateVideoPayload {
  video: File;
  thumbnail: File;
  duration?: string;
  views?: string;
  location?: string;
}

export type UpdateVideoPayload = Partial<Omit<CreateVideoPayload, 'thumbnail' | 'video'>> & {
  thumbnail?: File;
  video?: File;
};
