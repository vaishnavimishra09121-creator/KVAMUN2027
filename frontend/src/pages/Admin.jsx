import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { Sheet, Link2, Unlink, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Admin() {
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);
  const [params] = useSearchParams();
  const justConnected = params.get("connected") === "1";

  const load = async () => {
    try {
      const { data } = await axios.get(`${API}/sheets/status`);
      setStatus(data);
    } catch {
      setStatus({ configured: false, connected: false });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const disconnect = async () => {
    setBusy(true);
    try {
      await axios.delete(`${API}/sheets/connection`);
      await load();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F9F9] flex items-center justify-center px-6">
      <div
        data-testid="admin-panel"
        className="w-full max-w-lg rounded-lg bg-white border border-[#E5E5E5] p-10 shadow-[0_4px_20px_rgba(29,155,216,0.08)]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#5E9E22]/10 text-[#5E9E22]">
            <Sheet className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0B3D66]">Admin — Google Sheets</h1>
            <p className="text-sm text-[#4A4E69]">KVMUN 2027 responses sync</p>
          </div>
        </div>

        {justConnected && (
          <p data-testid="admin-connected-banner" className="mt-6 rounded-lg bg-[#5E9E22]/10 border border-[#5E9E22]/30 px-4 py-3 text-sm text-[#0B3D66]">
            Google Sheet connected. Every new delegate and ambassador response will sync automatically.
          </p>
        )}

        {!status ? (
          <p className="mt-8 text-sm text-[#4A4E69]">Loading…</p>
        ) : !status.configured ? (
          <p data-testid="admin-not-configured" className="mt-8 text-sm text-[#4A4E69]">
            Google Sheets is not configured yet. The site owner needs to add Google credentials first.
          </p>
        ) : status.connected ? (
          <div className="mt-8 space-y-4">
            <p data-testid="admin-connected-status" className="text-sm text-[#0B3D66]">
              Connected as <strong>{status.connected_email}</strong>. Only this Google account can see the sheet.
            </p>
            <a
              data-testid="admin-open-sheet"
              href={status.sheet_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1D9BD8] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1283BC]"
            >
              Open the Sheet
            </a>
            <button
              data-testid="admin-disconnect-btn"
              onClick={disconnect}
              disabled={busy}
              className="ml-3 inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] px-6 py-3 text-sm font-semibold text-[#4A4E69] transition-all duration-300 hover:border-red-300 hover:text-red-500"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Unlink className="h-4 w-4" />}
              Disconnect
            </button>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-sm text-[#4A4E69] mb-4">
              Connect your Google account once. A private sheet named "KVMUN 2027 — Registrations" will be created
              in your Drive — only you can see it — and every form response will sync there.
            </p>
            <a
              data-testid="admin-connect-btn"
              href={`${API}/oauth/sheets/login`}
              className="inline-flex items-center gap-2 rounded-full bg-[#5E9E22] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4E861C]"
            >
              <Link2 className="h-4 w-4" /> Connect Google Sheets
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
