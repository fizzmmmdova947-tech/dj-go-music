import { apiClient } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  Testimonial,
  CreateTestimonialPayload,
  UpdateTestimonialPayload,
} from '../types';

// NOTE: testimonials currently come from static mock data (in
// data/mockData.ts). These endpoints are prepared for when that is
// replaced by the Laravel API — not wired up to the UI yet.

export const getTestimonials = async (): Promise<Testimonial[]> => {
  const { data } = await apiClient.get<ApiListResponse<Testimonial>>('/testimonials');
  return data.data;
};

export const getTestimonial = async (id: string): Promise<Testimonial> => {
  const { data } = await apiClient.get<ApiItemResponse<Testimonial>>(`/testimonials/${id}`);
  return data.data;
};

export const createTestimonial = async (payload: CreateTestimonialPayload): Promise<Testimonial> => {
  const { data } = await apiClient.post<ApiItemResponse<Testimonial>>('/testimonials', payload);
  return data.data;
};

export const updateTestimonial = async (
  id: string,
  payload: UpdateTestimonialPayload
): Promise<Testimonial> => {
  const { data } = await apiClient.patch<ApiItemResponse<Testimonial>>(`/testimonials/${id}`, payload);
  return data.data;
};

export const deleteTestimonial = async (id: string): Promise<void> => {
  await apiClient.delete(`/testimonials/${id}`);
};
