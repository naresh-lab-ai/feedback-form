import { useState } from "react";
import { FeedbackForm } from "./components/FeedbackForm";
import { useQueryProduct } from "./hooks/useQueryProduct";
import { postToGoogleSheets } from "./services/googleSheets";
import { FeedbackEntry } from "./types/feedback";
import "./styles/print.css";

export function App() {
  const queryProduct = useQueryProduct("My Product");
  const [submissionError, setSubmissionError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleFeedbackSubmit = async (entry: FeedbackEntry) => {
    setSubmissionError("");
    try {
      await postToGoogleSheets(entry);
      setSubmitted(true);
    } catch {
      setSubmissionError(
        "We couldn't send your feedback. Please check your connection and try again.",
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 px-4 py-6">
      <div className="max-w-5xl mx-auto">
        <header className="max-w-xl mx-auto mb-6">
          <h1 className="text-xl font-bold text-slate-900">Customer Feedback</h1>
        </header>

        {submitted ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
            <div className="text-4xl mb-2">🎉</div>
            <h2 className="text-xl font-bold">Thank you for your feedback!</h2>
            <p className="text-sm text-slate-500 mt-1">Your response has been recorded.</p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <FeedbackForm
            productName={queryProduct}
            onSubmit={handleFeedbackSubmit}
            submissionError={submissionError}
          />
        )}
      </div>
    </main>
  );
}

export default App;
