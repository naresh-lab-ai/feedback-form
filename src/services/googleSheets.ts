import { FeedbackEntry } from "../types/feedback";

const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz7mstpEo8ahl_bqSsg78VqwYvOoVE7n9cFJUGPH7c7LX2LRuedukNE0WgxKHNykij8/exec";

export async function postToGoogleSheets(entry: FeedbackEntry): Promise<void> {
  await fetch(GOOGLE_APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(entry),
  });
}
