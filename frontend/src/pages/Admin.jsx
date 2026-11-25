import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { Lock, Loader2, RefreshCw, Users, Megaphone, Download } from "lucide-react";
import { Input } from "@/components/ui/input";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const th = "px-4 py-2 text-left text-xs uppercase tracking-widest text-[#4A4E69] whitespace-nowrap";
const td = "px-4 py-3 text-sm text-[#0B3D66] whitespace-nowrap";

const fmt = (iso) =>
  iso ? new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

const downloadCsv = (filename, headers, rows) => {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers, ...rows].map((r) => r.map(esc).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export default function Admin() {
  const [params] = useSearchParams();
  const urlKey = params.get("key") || "";
  const [key, setKey] = useState(urlKey || sessionStorage.getItem("admin_key") || "");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [delegates, setDelegates] = useState(null);
  const [ambassadors, setAmbassadors] = useState(null);

  const load = async (k) => {
    setLoading(true);
    setError("");
    try {
      const headers = { "x-admin-key": k };
      const [regs, cas] = await Promise.all([
        axios.get(`${API}/registrations`, { headers, params: { limit: 200 } }),
        axios.get(`${API}/campus-ambassadors`, { headers, params: { limit: 200 } }),
      ]);
      setDelegates(regs.data);
      setAmbassadors(cas.data);
      setAuthed(true);
      sessionStorage.setItem("admin_key", k);
    } catch {
      setError("Wrong admin key");
      sessionStorage.removeItem("admin_key");
    } finally {
      setLoading(false);
    }
  };

  // Auto-login when the key arrives in the link (…/admin?key=KVAMUN2027)
  useEffect(() => {
    if (urlKey && !authed) load(urlKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKey]);

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#F4F9F9] flex items-center justify-center px-6">
        <form
          data-testid="admin-login-form"
          onSubmit={(e) => {
            e.preventDefault();
            load(key);
          }}
          className="w-full max-w-sm rounded-lg bg-white border border-[#E5E5E5] p-10 shadow-[0_4px_20px_rgba(29,155,216,0.08)] text-center"
        >
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#5E9E22]/10 text-[#5E9E22]">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#0B3D66]">Admin Access</h1>
          <p className="mt-2 text-sm text-[#4A4E69]">Enter the admin key to view all responses.</p>
          <Input
            data-testid="admin-key-input"
            type="password"
            placeholder="Admin key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="mt-6 bg-white border-[#E5E5E5] text-[#0B3D66] h-12"
          />
          {error && (
            <p data-testid="admin-key-error" className="mt-3 text-sm text-red-500">{error}</p>
          )}
          <button
            type="submit"
            data-testid="admin-login-btn"
            disabled={loading || !key}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5E9E22] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4E861C] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "View Responses"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F9F9] py-14 px-6">
      <div className="max-w-7xl mx-auto" data-testid="admin-dashboard">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold text-[#0B3D66]">KVMUN 2027 — Responses</h1>
          <button
            data-testid="admin-refresh-btn"
            onClick={() => load(key)}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3D66] hover:border-[#5E9E22] transition-colors"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>

        <section className="mt-10">
          {[
            { title: "KVA Student Registrations", rows: (delegates || []).filter((r) => r.is_kva), file: "kvmun-kva-students.csv", testid: "kva" },
            { title: "External Delegate Registrations", rows: (delegates || []).filter((r) => !r.is_kva), file: "kvmun-external-delegates.csv", testid: "external" },
          ].map((group) => (
            <div key={group.testid} className="mb-12" data-testid={`delegates-${group.testid}-section`}>
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#0B3D66]">
                <Users className="h-5 w-5 text-[#1D9BD8]" /> {group.title}
                <span data-testid={`delegate-count-${group.testid}`} className="text-sm font-body font-medium text-[#4A4E69]">
                  ({group.rows.length})
                </span>
              </h2>
              <button
                data-testid={`export-delegates-${group.testid}-btn`}
                onClick={() =>
                  downloadCsv(
                    group.file,
                    ["Timestamp","Name","Email","Phone","Guardian","Guardian Phone","Class & School","Committee 1","Portfolio 1","Portfolio 2","Committee 2","Portfolio Backup","Code","Fee Due","Payment"],
                    group.rows.map((r) => [r.created_at, r.full_name, r.email, r.phone, r.guardian_name, r.guardian_phone, r.institution, r.committee_preference, r.portfolio_preference, r.portfolio_preference_alt, r.committee_preference_2, r.portfolio_preference_2, r.discount_code, r.fee_due, r.payment_status])
                  )
                }
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1D9BD8] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1283BC]"
              >
                <Download className="h-4 w-4" /> Download Spreadsheet (CSV)
              </button>
              <div className="mt-4 overflow-x-auto rounded-lg bg-white border border-[#E5E5E5]">
                <table className="w-full" data-testid={`delegates-table-${group.testid}`}>
                  <thead className="border-b border-[#E5E5E5] bg-[#F4F9F9]">
                    <tr>
                      <th className={th}>When</th><th className={th}>Name</th><th className={th}>Email</th>
                      <th className={th}>Phone</th><th className={th}>Guardian</th><th className={th}>Guardian Phone</th>
                      <th className={th}>Class &amp; School</th><th className={th}>Committee 1</th>
                      <th className={th}>Portfolio 1</th><th className={th}>Portfolio 2</th>
                      <th className={th}>Committee 2</th><th className={th}>Portfolio (Backup)</th>
                      <th className={th}>Code</th><th className={th}>Fee</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.rows.length === 0 && (
                      <tr><td className={`${td} text-[#4A4E69]`} colSpan={14}>No registrations yet.</td></tr>
                    )}
                    {group.rows.map((r) => (
                      <tr key={r.id} className="border-b border-[#E5E5E5]/60 last:border-0">
                        <td className={td}>{fmt(r.created_at)}</td>
                        <td className={`${td} font-medium`}>{r.full_name}</td>
                        <td className={td}>{r.email}</td>
                        <td className={td}>{r.phone}</td>
                        <td className={td}>{r.guardian_name}</td>
                        <td className={td}>{r.guardian_phone}</td>
                        <td className={td}>{r.institution}</td>
                        <td className={td}>{r.committee_preference}</td>
                        <td className={td}>{r.portfolio_preference}</td>
                        <td className={td}>{r.portfolio_preference_alt}</td>
                        <td className={td}>{r.committee_preference_2 || "—"}</td>
                        <td className={td}>{r.portfolio_preference_2 || "—"}</td>
                        <td className={td}>{r.discount_code || "—"}</td>
                        <td className={`${td} font-semibold`}>₹{r.fee_due}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#0B3D66]">
            <Megaphone className="h-5 w-5 text-[#5E9E22]" /> Campus Ambassador Applications
            <span data-testid="ca-count" className="text-sm font-body font-medium text-[#4A4E69]">
              ({ambassadors?.length ?? 0})
            </span>
          </h2>
          <button
            data-testid="export-ambassadors-btn"
            onClick={() =>
              downloadCsv(
                "kvmun-campus-ambassadors.csv",
                ["Timestamp","Name","Grade","School","Contact","Email","Experience","Why Join"],
                (ambassadors || []).map((c) => [c.created_at, c.full_name, c.grade, c.school, c.phone, c.email, c.experience, c.why_join])
              )
            }
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#5E9E22] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#4E861C]"
          >
            <Download className="h-4 w-4" /> Download Spreadsheet (CSV)
          </button>
          <div className="mt-4 overflow-x-auto rounded-lg bg-white border border-[#E5E5E5]">
            <table className="w-full" data-testid="ambassadors-table">
              <thead className="border-b border-[#E5E5E5] bg-[#F4F9F9]">
                <tr>
                  <th className={th}>When</th><th className={th}>Name</th><th className={th}>Grade</th>
                  <th className={th}>School</th><th className={th}>Contact</th><th className={th}>Email</th>
                  <th className={th}>Experience</th><th className={th}>Why Join</th>
                </tr>
              </thead>
              <tbody>
                {ambassadors?.length === 0 && (
                  <tr><td className={`${td} text-[#4A4E69]`} colSpan={8}>No applications yet.</td></tr>
                )}
                {ambassadors?.map((c) => (
                  <tr key={c.id} className="border-b border-[#E5E5E5]/60 last:border-0 align-top">
                    <td className={td}>{fmt(c.created_at)}</td>
                    <td className={`${td} font-medium`}>{c.full_name}</td>
                    <td className={td}>{c.grade}</td>
                    <td className={td}>{c.school}</td>
                    <td className={td}>{c.phone}</td>
                    <td className={td}>{c.email}</td>
                    <td className={`${td} whitespace-normal max-w-xs`}>{c.experience}</td>
                    <td className={`${td} whitespace-normal max-w-xs`}>{c.why_join}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
