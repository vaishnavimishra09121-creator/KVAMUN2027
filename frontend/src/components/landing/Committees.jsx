import { Globe2, Landmark, Scale, Trophy, Eye, Camera, Users } from "lucide-react";

const committees = [
  {
    name: "UN Trade And Development",
    agenda:
      "Addressing the rapid demand for critical minerals with special emphasis on semi-conductor value chain development.",
    icon: Globe2,
  },
  {
    name: "UN General Assembly",
    agenda:
      "Social, humanitarian & cultural issues — deliberation on linguistic, cultural and religious minorities with special emphasis on China's Unity Law.",
    icon: Users,
  },
  {
    name: "Lok Sabha",
    agenda: "Deliberation on the DPDP bill and its impact on investigative journalism.",
    icon: Landmark,
  },
  {
    name: "Law Commission of India",
    agenda:
      "Deliberation on the need for a Uniform Civil Code with special emphasis on rights for women, transgenders, religious minorities and same-sex couples.",
    icon: Scale,
  },
  {
    name: "IPL",
    agenda: "Auction.",
    icon: Trophy,
  },
  {
    name: "CCC",
    agenda: "Classified.",
    icon: Eye,
  },
  {
    name: "International Press",
    agenda: "Journalism, Photography and Videography.",
    icon: Camera,
  },
];

export const Committees = () => (
  <section id="committees" data-testid="committees-section" className="py-20 md:py-32 bg-[#F4F9F9]">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <p className="text-sm tracking-[0.3em] uppercase text-[#5E9E22] font-semibold mb-4">
        Seven Committees
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3D66] tracking-tight max-w-2xl">
        Agendas that demand your voice
      </h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {committees.map((c, i) => (
          <article
            key={c.name}
            data-testid={`committee-card-${i}`}
            className="group rounded-lg bg-white border border-[#E5E5E5] p-8 shadow-[0_4px_20px_rgba(29,155,216,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-[#5E9E22] hover:shadow-[0_12px_30px_rgba(94,158,34,0.15)]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1D9BD8]/10 text-[#1D9BD8] transition-colors duration-300 group-hover:bg-[#5E9E22]/10 group-hover:text-[#5E9E22]">
              <c.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-[#0B3D66]">{c.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4E69]">{c.agenda}</p>
          </article>
        ))}
        <article
          data-testid="committee-card-cta"
          className="rounded-lg bg-gradient-to-br from-[#1D9BD8] to-[#5E9E22] p-8 flex flex-col justify-between text-white shadow-[0_4px_20px_rgba(29,155,216,0.08)]"
        >
          <h3 className="font-display text-2xl font-bold">Your committee awaits</h3>
          <a
            href="#register"
            data-testid="committee-cta-link"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B3D66] transition-transform duration-300 hover:scale-105"
          >
            Claim your seat
          </a>
        </article>
      </div>
    </div>
  </section>
);
