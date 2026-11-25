import { MapPin, CalendarDays, MessageCircle, Mail, Instagram } from "lucide-react";
import { CONTACTS, waLink } from "./contacts";

export const Footer = () => (
  <footer data-testid="footer" className="bg-[#0B3D66] py-14">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="https://customer-assets-0z36b82j.emergentagent.net/job_model-un-3--8bjbx6f6/artifacts/abd4a92a866246a6_WhatsApp%20Image%202026-11-25%20at%2020.06.27.jpeg"
              alt="KVAMUN crest"
              className="h-14 w-14 rounded-full object-cover ring-2 ring-white/30"
            />
            <span className="font-display font-bold text-white text-lg">
              Kaanger Valley MUN <span className="text-[#A9E2F5]">2027</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-white/60 max-w-sm">
            Diplomacy, debate and decisive leadership — hosted by Kaanger Valley Academy.
          </p>
        </div>
        <div className="space-y-2 text-sm text-white/80">
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#5E9E22]" /> 24th&ndash;25th April 2027
          </p>
          <a
            data-testid="footer-location-link"
            href="https://maps.app.goo.gl/Gi1aoJT4WUDwu8R97"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#A9E2F5] transition-colors"
          >
            <MapPin className="h-4 w-4 text-[#5E9E22]" /> Kaanger Valley Academy, Raipur, Chhattisgarh
          </a>
          <div className="space-y-2 text-sm text-white/80">
            <p className="text-xs uppercase tracking-widest text-[#A9E2F5]">WhatsApp Us</p>
            {CONTACTS.map((c, i) => c.active ? (
                <a
                  key={i}
                  data-testid={`footer-whatsapp-link-${i}`}
                  href={waLink(c.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#A9E2F5] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#5E9E22]" /> {c.name}
                  {c.label !== c.name ? ` (${c.label})` : ""}: {c.phone}
                </a>
              ) : (
                <p key={i} data-testid={`footer-whatsapp-link-${i}`} className="flex items-center gap-2 text-white/40">
                  <MessageCircle className="h-4 w-4 text-[#5E9E22]/50" /> {c.label} — number to be announced
                </p>
              )
            )}
            <a
              data-testid="footer-email-link"
              href="mailto:kvamun2.0@gmail.com"
              className="flex items-center gap-2 hover:text-[#A9E2F5] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#5E9E22]" /> kvamun2.0@gmail.com
            </a>
            <a
              data-testid="footer-instagram-link"
              href="https://www.instagram.com/kva.mun"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#A9E2F5] transition-colors"
            >
              <Instagram className="h-4 w-4 text-[#5E9E22]" /> Follow our page — @kva.mun
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        &copy; 2027 Kaanger Valley Model United Nations. All rights reserved.
      </div>
    </div>
  </footer>
);
