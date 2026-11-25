import { Check, ArrowRight } from "lucide-react";

const included = [
  "Two full days of committee sessions",
  "Public speaking, negotiation & policy debate",
  "Preparatory mock sessions for first-timers",
  "Official delegate kit and placard",
  "Certificate of merit for every delegate",
  "Cash prizes for outstanding delegates",
  "Meals and refreshments on both days",
  "Transport available for delegates",
];

export const Fees = ({ onRegister }) => (
  <section id="fees" data-testid="fees-section" className="py-20 md:py-32 bg-[#0B3D66] relative overflow-hidden">
    <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#1D9BD8]/20 blur-3xl" />
    <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#5E9E22]/20 blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm tracking-[0.3em] uppercase text-[#A9E2F5] font-semibold mb-4">
            Delegate Fees
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Early bird registration
          </h2>
          <div className="mt-8 flex items-end gap-3">
            <span data-testid="fee-amount" className="font-display text-6xl sm:text-7xl font-bold text-[#A9E2F5]">
              &#8377;1199
            </span>
            <span className="mb-3 rounded-full bg-[#5E9E22] px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
              Early Bird
            </span>
          </div>
          <p className="mt-4 text-white/70 text-base">
            Open to students from Class 6th to College. Have an institutional code?
            Apply it in the form for an instant discount.
          </p>
          <p className="mt-3 text-white/70 text-base">
            KVA student?{" "}
            <a href="/kva" data-testid="fees-kva-link" className="font-semibold text-[#A9E2F5] hover:text-white underline underline-offset-4">
              Your fee is &#8377;799 — register here
            </a>
          </p>
          <button
            data-testid="fees-register-btn"
            onClick={onRegister}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5E9E22] px-8 py-4 text-white font-semibold transition-all duration-300 hover:bg-[#4E861C] hover:scale-105"
          >
            Register at Early Bird <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <ul className="space-y-4">
          {included.map((item) => (
            <li
              key={item}
              data-testid={`fee-included-${item.slice(0, 20).toLowerCase().replace(/\s/g, "-")}`}
              className="flex items-center gap-4 rounded-lg bg-white/5 border border-white/10 px-6 py-4 backdrop-blur-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5E9E22]/20 text-[#5E9E22]">
                <Check className="h-4 w-4" />
              </span>
              <span className="text-white/90 text-sm sm:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
