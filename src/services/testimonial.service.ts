import * as testimonialsApi from '../api/testimonials';

// Thin wrapper around src/api/testimonials.ts. Components must go through
// this service layer rather than importing src/api directly.
export const testimonialService = {
  getTestimonials: testimonialsApi.getTestimonials,
  getTestimonial: testimonialsApi.getTestimonial,
  createTestimonial: testimonialsApi.createTestimonial,
  updateTestimonial: testimonialsApi.updateTestimonial,
  deleteTestimonial: testimonialsApi.deleteTestimonial,
};
