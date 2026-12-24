import { useState, FormEvent } from "react";
import { FEEDBACK_TAGS, FeedbackEntry } from "../types/feedback";

interface Props {
  productName: string;
  onSubmit: (entry: FeedbackEntry) => Promise<void>;
  submissionError: string;
}

export function FeedbackForm({ productName, onSubmit, submissionError }: Props) {
  const [rating, setRating] = useState(0);
  const [nps, setNps] = useState<number | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleTag = (tag: string) => {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (rating === 0) return setError("Please choose a star rating.");
    if (nps === null) return setError("Please choose an NPS score (0–10).");
    setError("");
    setSubmitting(true);

    const entry: FeedbackEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0],
      product: productName,
      rating,
      nps,
      tags,
      comment: comment.trim(),
      name: name.trim() || "Anonymous",
      email: email.trim() || undefined,
    };

    await onSubmit(entry);
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">
        {productName}
      </span>
      <h2 className="text-2xl font-bold mt-2">How was your experience?</h2>
      <p className="text-sm text-slate-500 mb-5">Takes under 30 seconds.</p>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1">Overall Rating *</label>
        <div className="flex gap-2 text-3xl">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              className={n <= rating ? "text-amber-400" : "text-slate-300"}
              aria-label={`${n} stars`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">What stood out?</label>
        <div className="flex flex-wrap gap-2">
          {FEEDBACK_TAGS.map((tag) => {
            const active = tags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  active ? "bg-blue-50 border-blue-600 text-blue-700" : "border-slate-200 text-slate-600"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Recommend likelihood (0–10) *</label>
        <div className="grid grid-cols-11 gap-1">
          {Array.from({ length: 11 }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setNps(i)}
              className={`py-2 rounded-lg text-xs font-semibold border ${
                nps === i ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-700"
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1">Comments</label>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border border-slate-200 rounded-xl p-2.5 text-sm"
          placeholder="Anything we can improve?"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mb-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="border border-slate-200 rounded-xl p-2.5 text-sm"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (optional)"
          className="border border-slate-200 rounded-xl p-2.5 text-sm"
        />
      </div>

      {(error || submissionError) && (
        <p role="alert" className="text-sm text-red-600 mb-3">
          {error || submissionError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit Feedback"}
      </button>
    </form>
  );
}
