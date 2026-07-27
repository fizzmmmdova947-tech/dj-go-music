export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  badge?: string;
  features: string[];
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  specs: string[];
  iconName: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  date: string;
  url: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  genre: string;
  duration: string;
  bpm: number;
  audioFrequencyType: 'edm' | 'wedding' | 'house' | 'hiphop' | 'chill';
}

// Shared shapes for Laravel API responses. Laravel (via API Resources /
// ResourceCollections) typically wraps payloads like this, so the
// src/api/*.ts endpoint files reuse these instead of redefining them.

export interface ApiItemResponse<T> {
  data: T;
}

export interface ApiPaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface ApiPaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface ApiListResponse<T> {
  data: T[];
  links?: ApiPaginationLinks;
  meta?: ApiPaginationMeta;
}

export interface ApiValidationError {
  message: string;
  errors: Record<string, string[]>;
}
