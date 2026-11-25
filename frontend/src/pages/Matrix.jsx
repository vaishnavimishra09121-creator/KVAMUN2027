import { useEffect, useState } from "react";
import axios from "axios";
import { Check, X, RefreshCw } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Matrix() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API}/portfolio-matrix`);
      setData(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F9F9]">
      <header className="bg-white border-b border-[#E5E5E5] py-4 px-6 md:px-12 flex items-center justify-between">
        <a href="/" data-testid="matrix-back-home" className="font-display font-bold text-[#0B3D66] text-lg">
          KVMUN <span className="text-[#5E9E22]">2027</span>
        </a>
        <a href="/#register" data-testid="matrix-register-link"
          className="rounded-full bg-[#5E9E22] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4E861C] transition-colors">
          Register Now
        </a>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-[#5E9E22] font-semibold mb-3">Live Portfolio Matrix</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3D66] tracking-tight">
              Every portfolio, live
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4E69] max-w-xl">
              Portfolios grey out the moment someone picks them. Check availability before you register.
            </p>
          </div>
          <button
            data-testid="matrix-refresh-btn"
            onClick={load}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3D66] hover:border-[#5E9E22] transition-colors"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>

        {loading && !data ? (
          <p className="mt-12 text-[#4A4E69]">Loading matrix…</p>
        ) : (
          <div className="mt-12 space-y-10" data-testid="matrix-content">
            {data?.committees.map((c) => (
              <section key={c.name} data-testid={`matrix-committee-${c.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className="rounded-lg bg-white border border-[#E5E5E5] p-6 sm:p-8 shadow-[0_4px_20px_rgba(29,155,216,0.08)]">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B3D66]">{c.name}</h2>
                {c.groups.map((g) => (
                  <div key={g.group} className="mt-5">
                    <p className="text-xs uppercase tracking-widest text-[#4A4E69] mb-3">{g.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((item) =>
                        "slots" in item ? (
                          <span
                            key={item.name}
                            data-testid={`matrix-item-${c.name}-${item.name}`}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium border ${
                              item.remaining > 0
                                ? "bg-[#5E9E22]/10 text-[#0B3D66] border-[#5E9E22]/30"
                                : "bg-[#E5E5E5] text-[#4A4E69]/60 border-[#E5E5E5] line-through"
                            }`}
                          >
                            {item.name}
                            <span className="text-xs font-semibold text-[#5E9E22]">
                              {item.remaining > 0 ? `${item.remaining} left` : "full"}
                            </span>
                          </span>
                        ) : (
                          <span
                            key={item.name}
                            data-testid={`matrix-item-${c.name}-${item.name}`}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium border ${
                              item.taken
                                ? "bg-[#E5E5E5] text-[#4A4E69]/60 border-[#E5E5E5] line-through"
                                : "bg-[#5E9E22]/10 text-[#0B3D66] border-[#5E9E22]/30"
                            }`}
                          >
                            {item.taken ? <X className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5 text-[#5E9E22]" />}
                            {item.name}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </section>
            ))}
            <p className="text-sm text-[#4A4E69]">
              Law Commission of India portfolios are assigned by the Executive Board — mention your interest in the form.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
