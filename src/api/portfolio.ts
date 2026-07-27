import { apiClient, resolveMediaUrl } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  VideoPortfolioItem,
  CreateVideoPayload,
  UpdateVideoPayload,
} from '../types';

// Video portfolio (the "Portfolio" tab in Portfolio.tsx), backed by the
// Laravel Portfolio API (Video model, storage-backed thumbnail/video uploads).

const BASE_PATH = '/v1/portfolio/videos';

// The backend still requires title/category (not exposed in the UI anymore),
// so a fixed placeholder is sent to satisfy validation without user input.
const DEFAULT_TITLE = 'Video';
const DEFAULT_CATEGORY = 'Ümumi';

const toFormData = (payload: Partial<CreateVideoPayload>): FormData => {
  const formData = new FormData();
  formData.append('title', DEFAULT_TITLE);
  formData.append('category', DEFAULT_CATEGORY);
  if (payload.video) formData.append('video', payload.video);
  if (payload.thumbnail) formData.append('thumbnail', payload.thumbnail);
  if (payload.duration !== undefined) formData.append('duration', payload.duration ?? '');
  if (payload.views !== undefined) formData.append('views', payload.views ?? '');
  if (payload.location !== undefined) formData.append('location', payload.location ?? '');
  return formData;
};

// The API should return absolute URLs, but resolve them defensively in case
// a relative storage path ever comes through (thumbnail is always a stored
// file; videoUrl may be a stored file OR an already-absolute external link).
const mapVideo = (video: VideoPortfolioItem): VideoPortfolioItem => ({
  ...video,
  videoUrl: resolveMediaUrl(video.videoUrl) ?? video.videoUrl,
  thumbnail: resolveMediaUrl(video.thumbnail) ?? video.thumbnail,
});

export const getVideos = async (): Promise<VideoPortfolioItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<VideoPortfolioItem>>(BASE_PATH);
  return data.data.map(mapVideo);
};

export const getVideo = async (id: string): Promise<VideoPortfolioItem> => {
  const { data } = await apiClient.get<ApiItemResponse<VideoPortfolioItem>>(`${BASE_PATH}/${id}`);
  return mapVideo(data.data);
};

export const createVideo = async (payload: CreateVideoPayload): Promise<VideoPortfolioItem> => {
  const { data } = await apiClient.post<ApiItemResponse<VideoPortfolioItem>>(BASE_PATH, toFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapVideo(data.data);
};

export const updateVideo = async (
  id: string,
  payload: UpdateVideoPayload
): Promise<VideoPortfolioItem> => {
  // PHP does not populate uploaded files for native PUT requests, so file
  // updates are sent as POST with a Laravel _method=PUT override.
  const formData = toFormData(payload);
  formData.append('_method', 'PUT');
  const { data } = await apiClient.post<ApiItemResponse<VideoPortfolioItem>>(`${BASE_PATH}/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapVideo(data.data);
};

export const deleteVideo = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
