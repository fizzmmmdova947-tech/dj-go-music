import * as faqApi from '../api/faq';

// Thin wrapper around src/api/faq.ts. Components must go through this
// service layer rather than importing src/api directly.
export const faqService = {
  getFaqs: faqApi.getFaqs,
  getFaq: faqApi.getFaq,
  createFaq: faqApi.createFaq,
  updateFaq: faqApi.updateFaq,
  deleteFaq: faqApi.deleteFaq,
};
