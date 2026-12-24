import { FeedbackEntry } from "../types/feedback";

const STORAGE_KEY = "product_feedback_entries_v2";
const WEBHOOK_KEY = "product_feedback_webhook_url";

const SAMPLE_DATA: FeedbackEntry[] = [
  {
    id: "seed-1",
    date: "2026-12-20",
    product: "My Product",
    rating: 5,
    nps: 10,
    tags: ["Quality", "Design"],
    comment: "Clean setup and quick onboarding.",
    name: "Ananya",
  },
  {
    id: "seed-2",
    date: "2026-12-22",
    product: "My Product",
    rating: 4,
    nps: 8,
    tags: ["Value for Money"],
    comment: "Solid overall value.",
    name: "Vikram",
  },
];

export function loadFeedback(): FeedbackEntry[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
    return SAMPLE_DATA;
  }
  return JSON.parse(raw) as FeedbackEntry[];
}

export function saveFeedback(entry: FeedbackEntry): FeedbackEntry[] {
  const next = [entry, ...loadFeedback()];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearFeedback(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
}

export function getWebhookUrl(): string {
  return localStorage.getItem(WEBHOOK_KEY) ?? "";
}

export function setWebhookUrl(url: string): void {
  localStorage.setItem(WEBHOOK_KEY, url.trim());
}

export async function postToWebhook(entry: FeedbackEntry): Promise<void> {
  const url = getWebhookUrl();
  if (!url || !/^https?:\/\//i.test(url)) return;

  await fetch(url, {
    method: "POST",
    mode: "no-cors", // Works with Google Apps Script web apps
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
}

export function exportFeedbackCsv(entries: FeedbackEntry[]): void {
  const header = ["Date", "Product", "Rating", "NPS", "Tags", "Comment", "Name", "Email"];
  const rows = entries.map((r) =>
    [
      r.date,
      r.product,
      r.rating,
      r.nps,
      r.tags.join("; "),
      `"${r.comment.replace(/"/g, '""')}"`,
      r.name,
      r.email ?? "",
    ].join(",")
  );

  const blob = new Blob([[header.join(","), ...rows].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "feedback-responses.csv";
  link.click();
}
