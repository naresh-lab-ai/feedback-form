import { useState } from "react";
import { Header } from "./components/Header";
import { FeedbackForm } from "./components/FeedbackForm";
import { QrGeneratorPanel } from "./components/QrGeneratorPanel";
import { DashboardPanel } from "./components/DashboardPanel";
import { useQueryProduct } from "./hooks/useQueryProduct";
import {
  clearFeedback,
  loadFeedback,
  postToWebhook,
  saveFeedback,
} from "./services/storage";
import { FeedbackEntry } from "./types/feedback";
import "./styles/print.css";

export function App() {
  const queryProduct = useQueryProduct("My Product");
  const [productName, setProductName] = useState(queryProduct);
  const [activeTab, setActiveTab] = useState<"form" | "admin">("form");
  const [entries, setEntries] = useState<FeedbackEntry[]>(loadFeedback);
  const [submitted, setSubmitted] = useState(false);

  const handleFeedbackSubmit = async (entry: FeedbackEntry) => {
    const next = saveFeedback(entry);
    setEntries(next);
    await postToWebhook(entry);
    setSubmitted(true);
  };

  const handleClear = () => {
    clearFeedback();
    setEntries([]);
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 px-4 py-6">
      <div className="max-w-5xl mx-auto">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "form" ? (
          submitted ? (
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
            <FeedbackForm productName={productName} onSubmit={handleFeedbackSubmit} />
          )
        ) : (
          <div className="space-y-6">
            <QrGeneratorPanel
              productName={productName}
              onProductNameChange={setProductName}
            />
            <DashboardPanel entries={entries} onClear={handleClear} />
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
