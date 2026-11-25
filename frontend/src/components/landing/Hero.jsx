import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ArrowRight, MessageCircle } from "lucide-react";

const EVENT_DATE = new Date("2026-04-24T09:00:00+05:30");

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  return {
    live: diff > 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const CountUnit = ({ value, label }) => (
  <div className="flex flex-col items-center" data-testid={`countdown-${label}`}>
    <span className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#90E0EF]">{label}</span>
  </div>
);

export const Hero = ({ onRegister }) => {
  const cd = useCountdown(EVENT_DATE);
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
    >
      <img
        src="https://images.unsplash.com/photo-1623278589094-6741f418d3bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNzl8MHwxfHNlYXJjaHwzfHxtb2RlbCUyMHVuaXRlZCUyMG5hdGlvbnMlMjBkZWxlZ2F0ZXxlbnwwfHx8fDE3OTU2MTQ0MTN8MA&ixlib=rb-4.1.0&q=85"
        alt="United Nations headquarters entrance"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#03045E]/90 via-[#03045E]/70 to-[#0077B6]/50" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-28 w-full">
        <div className="max-w-3xl">
          <p className="text-sm tracking-[0.3em] uppercase text-[#90E0EF] mb-6 font-medium">
            Raipur &bull; Chhattisgarh
          </p>
          <h1
            data-testid="hero-title"
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05]"
          >
            Kaanger Valley Model United Nations{" "}
            <span className="text-[#90E0EF]">2027</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-white/90">
            <span className="inline-flex items-center gap-2" data-testid="hero-dates">
              <CalendarDays className="h-5 w-5 text-[#2A9D8F]" />
              24th&ndash;25th April 2026
            </span>
            <a
              className="inline-flex items-center gap-2 hover:text-[#90E0EF] transition-colors"
              data-testid="hero-venue"
              href="https://maps.app.goo.gl/Gi1aoJT4WUDwu8R97"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="h-5 w-5 text-[#2A9D8F]" />
              Kaanger Valley Academy, Raipur
            </a>
          </div>
          <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
            Two days of diplomacy, debate and decisive leadership. Seven committees.
            Cash prizes, quality committees and a certificate of merit await.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              data-testid="hero-register-btn"
              onClick={onRegister}
              className="inline-flex items-center gap-2 rounded-full bg-[#2A9D8F] px-8 py-4 text-white font-semibold transition-all duration-300 hover:bg-[#21867A] hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F] focus:ring-offset-2"
            >
              Register Now <ArrowRight className="h-4 w-4" />
            </button>
            <a
              data-testid="hero-whatsapp-btn"
              href="https://wa.me/919179583102?text=Hello!%20I%20am%20interested%20in%20registering%20for%20Kaanger%20Valley%20MUN%202027."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-white font-semibold transition-all duration-300 hover:bg-white/10 hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
          <div className="mt-14 inline-flex items-center gap-6 sm:gap-8 rounded-2xl bg-white/10 backdrop-blur-md px-8 py-5 border border-white/15">
            {cd.live ? (
              <>
                <CountUnit value={cd.days} label="days" />
                <span className="text-[#90E0EF] text-2xl font-display">:</span>
                <CountUnit value={cd.hours} label="hours" />
                <span className="text-[#90E0EF] text-2xl font-display">:</span>
                <CountUnit value={cd.minutes} label="mins" />
                <span className="text-[#90E0EF] text-2xl font-display">:</span>
                <CountUnit value={cd.seconds} label="secs" />
              </>
            ) : (
              <span data-testid="countdown-open" className="font-display text-2xl sm:text-3xl font-bold text-white">
                Early Bird Registrations <span className="text-[#90E0EF]">Open Now</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
