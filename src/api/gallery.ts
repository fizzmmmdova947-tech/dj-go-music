import { apiClient, resolveMediaUrl } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  PhotoPortfolioItem,
  CreatePhotoPayload,
  UpdatePhotoPayload,
} from '../types';

// Photo gallery (the masonry "Gallery" tab in Portfolio.tsx), backed by the
// Laravel Portfolio API (Photo model, storage-backed image uploads).

const BASE_PATH = '/v1/portfolio/photos';

// The backend still requires title/category (not exposed in the UI anymore),
// so a fixed placeholder is sent to satisfy validation without user input.
const DEFAULT_TITLE = 'Şəkil';
const DEFAULT_CATEGORY = 'Ümumi';

const toFormData = (payload: Partial<CreatePhotoPayload>): FormData => {
  const formData = new FormData();
  formData.append('title', DEFAULT_TITLE);
  formData.append('category', DEFAULT_CATEGORY);
  if (payload.image) formData.append('image', payload.image);
  return formData;
};

// The API should return an absolute imageUrl, but resolve it defensively in
// case a relative storage path ever comes through.
const mapPhoto = (photo: PhotoPortfolioItem): PhotoPortfolioItem => ({
  ...photo,
  imageUrl: resolveMediaUrl(photo.imageUrl) ?? photo.imageUrl,
});

export const getPhotos = async (): Promise<PhotoPortfolioItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<PhotoPortfolioItem>>(BASE_PATH);
  return data.data.map(mapPhoto);
};

export const getPhoto = async (id: string): Promise<PhotoPortfolioItem> => {
  const { data } = await apiClient.get<ApiItemResponse<PhotoPortfolioItem>>(`${BASE_PATH}/${id}`);
  return mapPhoto(data.data);
};

export const createPhoto = async (payload: CreatePhotoPayload): Promise<PhotoPortfolioItem> => {
  const { data } = await apiClient.post<ApiItemResponse<PhotoPortfolioItem>>(BASE_PATH, toFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapPhoto(data.data);
};

export const updatePhoto = async (
  id: string,
  payload: UpdatePhotoPayload
): Promise<PhotoPortfolioItem> => {
  // PHP does not populate uploaded files for native PUT requests, so file
  // updates are sent as POST with a Laravel _method=PUT override.
  const formData = toFormData(payload);
  formData.append('_method', 'PUT');
  const { data } = await apiClient.post<ApiItemResponse<PhotoPortfolioItem>>(`${BASE_PATH}/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapPhoto(data.data);
};

export const deletePhoto = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
