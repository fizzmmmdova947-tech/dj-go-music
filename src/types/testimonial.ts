export interface Testimonial {
  id: string;
  name: string;
  role: string;
  eventType: string;
  date: string;
  avatar: string;
  rating: number;
  comment: string;
  verified: boolean;
  location: string;
}

export type CreateTestimonialPayload = Omit<Testimonial, 'id'>;
export type UpdateTestimonialPayload = Partial<CreateTestimonialPayload>;
