import { useMemo, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { getWebhookUrl, setWebhookUrl } from "../services/storage";

interface Props {
  productName: string;
  onProductNameChange: (name: string) => void;
}

function getDefaultBaseUrl(): string {
  const { protocol, hostname, origin, pathname } = window.location;
  const isLive =
    (protocol === "https:" || protocol === "http:") &&
    hostname !== "localhost" &&
    hostname !== "127.0.0.1";
  return isLive ? `${origin}${pathname}` : "https://YOUR-USERNAME.github.io/product-feedback/";
}

export function QrGeneratorPanel({ productName, onProductNameChange }: Props) {
  const [baseUrl, setBaseUrl] = useState(getDefaultBaseUrl);
  const [webhook, setWebhook] = useState(getWebhookUrl);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const targetUrl = useMemo(() => {
    if (!/^https?:\/\//i.test(baseUrl.trim())) return null;
    try {
      const url = new URL(baseUrl.trim());
      url.searchParams.set("product", productName || "My Product");
      return url.toString();
    } catch {
      return null;
    }
  }, [baseUrl, productName]);

  const downloadPng = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `${(productName || "feedback").toLowerCase().replace(/\s+/g, "-")}-qr.png`;
    a.click();
  };

  const copyLink = async () => {
    if (!targetUrl) return;
    await navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveWebhook = () => {
    setWebhookUrl(webhook);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm grid md:grid-cols-2 gap-6">
      <div className="admin-inputs space-y-4">
        <h2 className="text-lg font-bold">QR Code Generator</h2>

        <div>
          <label className="block text-sm font-semibold mb-1">Product Name</label>
          <input
            value={productName}
            onChange={(e) => onProductNameChange(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Hosted Feedback URL (https://)</label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="w-full border border-slate-200 rounded-xl p-2.5 text-sm"
          />
          {!targetUrl && (
            <p className="text-xs text-amber-700 mt-1">Enter a valid http/https URL.</p>
          )}
          {targetUrl?.includes("YOUR-USERNAME") && (
            <p className="text-xs text-amber-700 mt-1">
              Replace YOUR-USERNAME with your GitHub Pages URL before printing.
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Central Webhook / Google Apps Script URL (Optional)
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              value={webhook}
              onChange={(e) => setWebhook(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="flex-1 border border-slate-200 rounded-xl p-2.5 text-sm"
            />
            <button
              type="button"
              onClick={saveWebhook}
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
            >
              Save
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={downloadPng}
            disabled={!targetUrl}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-50"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold"
          >
            Print Poster
          </button>
          <button
            type="button"
            onClick={copyLink}
            disabled={!targetUrl}
            className="border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-50"
          >
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>

      <div className="qr-poster flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center">
        <p className="print-only text-xl font-bold mb-1">Scan to Share Feedback</p>
        <p className="print-only text-sm font-semibold text-slate-600 mb-4">{productName}</p>
        <div ref={qrRef} className="bg-white p-4 rounded-xl">
          {targetUrl && (
            <QRCodeCanvas
              value={targetUrl}
              size={220}
              level="H"
              bgColor="#ffffff"
              fgColor="#000000"
            />
          )}
        </div>
        <p className="text-xs text-slate-500 mt-3 break-all">{targetUrl ?? ""}</p>
      </div>
    </div>
  );
}
