import { Gavel, MapPin, CalendarDays, MessageCircle } from "lucide-react";

export const Footer = () => (
  <footer data-testid="footer" className="bg-[#03045E] py-14">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0077B6] text-white">
              <Gavel className="h-4 w-4" />
            </span>
            <span className="font-display font-bold text-white text-lg">
              Kaanger Valley MUN <span className="text-[#90E0EF]">2027</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-white/60 max-w-sm">
            Diplomacy, debate and decisive leadership — hosted by Kaanger Valley Academy.
          </p>
        </div>
        <div className="space-y-2 text-sm text-white/80">
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#2A9D8F]" /> 24th&ndash;25th April 2026
          </p>
          <a
            data-testid="footer-location-link"
            href="https://maps.app.goo.gl/Gi1aoJT4WUDwu8R97"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#90E0EF] transition-colors"
          >
            <MapPin className="h-4 w-4 text-[#2A9D8F]" /> Kaanger Valley Academy, Raipur, Chhattisgarh
          </a>
          <a
            data-testid="footer-whatsapp-link"
            href="https://wa.me/919179583102"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#90E0EF] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#2A9D8F]" /> +91 91795 83102
          </a>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        &copy; 2026 Kaanger Valley Model United Nations. All rights reserved.
      </div>
    </div>
  </footer>
);
