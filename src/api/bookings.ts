import { apiClient } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  BookingFormData,
  BookingRequest,
  UpdateBookingStatusPayload,
} from '../types';

// Bookings, backed by the Laravel Booking API.

const BASE_PATH = '/v1/bookings';

export const getBookings = async (): Promise<BookingRequest[]> => {
  const { data } = await apiClient.get<ApiListResponse<BookingRequest>>(BASE_PATH);
  return data.data;
};

export const getBooking = async (id: string): Promise<BookingRequest> => {
  const { data } = await apiClient.get<ApiItemResponse<BookingRequest>>(`${BASE_PATH}/${id}`);
  return data.data;
};

export const createBooking = async (payload: BookingFormData): Promise<BookingRequest> => {
  const { data } = await apiClient.post<ApiItemResponse<BookingRequest>>(BASE_PATH, payload);
  return data.data;
};

export const updateBookingStatus = async (
  id: string,
  payload: UpdateBookingStatusPayload
): Promise<BookingRequest> => {
  const { data } = await apiClient.patch<ApiItemResponse<BookingRequest>>(`${BASE_PATH}/${id}/status`, payload);
  return data.data;
};

export const deleteBooking = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
