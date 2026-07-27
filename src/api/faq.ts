import { apiClient } from './client';
import { ApiItemResponse, ApiListResponse, FAQItem, CreateFaqPayload, UpdateFaqPayload } from '../types';

// NOTE: FAQ items currently come from static mock data (in
// data/mockData.ts). These endpoints are prepared for when that is
// replaced by the Laravel API — not wired up to the UI yet.

export const getFaqs = async (): Promise<FAQItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<FAQItem>>('/faq');
  return data.data;
};

export const getFaq = async (id: string): Promise<FAQItem> => {
  const { data } = await apiClient.get<ApiItemResponse<FAQItem>>(`/faq/${id}`);
  return data.data;
};

export const createFaq = async (payload: CreateFaqPayload): Promise<FAQItem> => {
  const { data } = await apiClient.post<ApiItemResponse<FAQItem>>('/faq', payload);
  return data.data;
};

export const updateFaq = async (id: string, payload: UpdateFaqPayload): Promise<FAQItem> => {
  const { data } = await apiClient.patch<ApiItemResponse<FAQItem>>(`/faq/${id}`, payload);
  return data.data;
};

export const deleteFaq = async (id: string): Promise<void> => {
  await apiClient.delete(`/faq/${id}`);
};
