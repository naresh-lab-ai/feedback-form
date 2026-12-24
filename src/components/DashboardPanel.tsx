import { FeedbackEntry } from "../types/feedback";
import { exportFeedbackCsv } from "../services/storage";

interface Props {
  entries: FeedbackEntry[];
  onClear: () => void;
}

export function DashboardPanel({ entries, onClear }: Props) {
  const total = entries.length;
  const avgRating = total
    ? (entries.reduce((sum, e) => sum + e.rating, 0) / total).toFixed(1)
    : "0.0";
  const avgNps = total
    ? (entries.reduce((sum, e) => sum + e.nps, 0) / total).toFixed(1)
    : "0.0";

  return (
    <div className="admin-analytics bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">Feedback Responses</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => exportFeedbackCsv(entries)}
            className="border border-slate-200 px-3.5 py-1.5 rounded-xl text-sm font-semibold"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={onClear}
            className="border border-red-200 bg-red-50 text-red-700 px-3.5 py-1.5 rounded-xl text-sm font-semibold"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Total Responses</div>
          <div className="text-2xl font-bold mt-1">{total}</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Average Rating</div>
          <div className="text-2xl font-bold mt-1">{avgRating} ★</div>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Average NPS</div>
          <div className="text-2xl font-bold mt-1">{avgNps}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 text-left">
              <th className="py-2 pr-3">Date</th>
              <th className="py-2 pr-3">Product</th>
              <th className="py-2 pr-3">Rating</th>
              <th className="py-2 pr-3">NPS</th>
              <th className="py-2 pr-3">Tags</th>
              <th className="py-2 pr-3">Comment</th>
              <th className="py-2">Name</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((r) => (
              <tr key={r.id} className="border-b border-slate-100">
                <td className="py-2.5 pr-3">{r.date}</td>
                <td className="py-2.5 pr-3">{r.product}</td>
                <td className="py-2.5 pr-3">{"★".repeat(r.rating)}</td>
                <td className="py-2.5 pr-3">{r.nps}/10</td>
                <td className="py-2.5 pr-3">{r.tags.join(", ") || "-"}</td>
                <td className="py-2.5 pr-3">{r.comment || "-"}</td>
                <td className="py-2.5">{r.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
