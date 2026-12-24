interface Props {
  activeTab: "form" | "admin";
  onTabChange: (tab: "form" | "admin") => void;
}

export function Header({ activeTab, onTabChange }: Props) {
  return (
    <header className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
      <h1 className="text-xl font-bold text-slate-900">Product Feedback &amp; QR Hub</h1>
      <nav className="inline-flex rounded-lg bg-slate-200 p-1 gap-1">
        <button
          type="button"
          onClick={() => onTabChange("form")}
          className={`px-3.5 py-1.5 rounded-md text-sm font-semibold ${
            activeTab === "form" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
          }`}
        >
          Customer Form
        </button>
        <button
          type="button"
          onClick={() => onTabChange("admin")}
          className={`px-3.5 py-1.5 rounded-md text-sm font-semibold ${
            activeTab === "admin" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
          }`}
        >
          QR Code &amp; Dashboard
        </button>
      </nav>
    </header>
  );
}
