export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type CreateFaqPayload = Omit<FAQItem, 'id'>;
export type UpdateFaqPayload = Partial<CreateFaqPayload>;
