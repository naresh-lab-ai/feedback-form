import { FeedbackEntry } from "../types/feedback";

const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzmKr4SVI1RbCrQTLieg5i-2Df8Bu5Dgam6D3sE4teGwgk6EO0lhhMCc9Z2co0WJFZa/exec";

export async function postToGoogleSheets(entry: FeedbackEntry): Promise<void> {
  await fetch(GOOGLE_APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(entry),
  });
}
