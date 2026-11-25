import { Trophy, Users, Award, Mic2, GraduationCap, Bus } from "lucide-react";

const points = [
  {
    icon: Trophy,
    title: "Cash Prizes",
    text: "Win big — cash prizes across committees reward the sharpest delegates of the conference.",
  },
  {
    icon: Users,
    title: "Quality Committees",
    text: "Seven carefully crafted committees, from the UN General Assembly to a classified crisis cell.",
  },
  {
    icon: Mic2,
    title: "Skills That Stay",
    text: "Sharpen public speaking, negotiation and policy debate — skills that outlast the conference.",
  },
  {
    icon: GraduationCap,
    title: "First-Timer Friendly",
    text: "Never done a MUN? Preparatory mock sessions walk first-time delegates through everything.",
  },
  {
    icon: Award,
    title: "Certificate of Merit",
    text: "Every delegate leaves with an official certificate of merit from Kaanger Valley MUN.",
  },
  {
    icon: Bus,
    title: "Transport Available",
    text: "Hassle-free travel — transport is available for delegates to and from the venue.",
  },
];

export const WhyAttend = () => (
  <section id="why" data-testid="why-section" className="py-20 md:py-32 bg-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src="https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/7230124125ee5bac__MG_7507.webp"
            alt="KVA MUN delegate addressing the committee"
            className="rounded-lg w-full object-cover shadow-[0_12px_30px_rgba(94,158,34,0.15)]"
          />
          <div className="absolute -bottom-6 -right-2 sm:-right-6 rounded-lg backdrop-blur-md bg-white/90 shadow-xl px-6 py-4 border border-[#E5E5E5]">
            <p className="font-display text-2xl font-bold text-[#1D9BD8]">Class 6 &ndash; College</p>
            <p className="text-xs uppercase tracking-widest text-[#4A4E69]">Open to all students</p>
          </div>
        </div>
        <div>
          <p className="text-sm tracking-[0.3em] uppercase text-[#5E9E22] font-semibold mb-4">
            Why Delegates Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3D66] tracking-tight">
            More than a conference — a proving ground
          </h2>
          <div className="mt-10 space-y-8">
            {points.map((p) => (
              <div key={p.title} className="flex gap-5" data-testid={`why-${p.title.toLowerCase().replace(/\s/g, "-")}`}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#5E9E22]/10 text-[#5E9E22]">
                  <p.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B3D66]">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A4E69]">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
