export interface BookingFormData {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  packageId: string;
  estimatedGuests: string;
  musicPreferences: string;
  message: string;
}

export interface BookingRequest extends BookingFormData {
  id: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface UpdateBookingStatusPayload {
  status: BookingRequest['status'];
  notes?: string;
}
