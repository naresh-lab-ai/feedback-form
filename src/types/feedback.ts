export interface FeedbackEntry {
  id: string;
  date: string;
  product: string;
  rating: number;
  nps: number;
  tags: string[];
  comment: string;
  name: string;
  email?: string;
}

export const FEEDBACK_TAGS = [
  "Quality",
  "Design",
  "Ease of Use",
  "Support",
  "Value for Money",
] as const;
