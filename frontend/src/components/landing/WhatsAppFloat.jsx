import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = () => (
  <a
    data-testid="whatsapp-float-btn"
    href="https://wa.me/919179583102?text=Hello!%20I%20am%20interested%20in%20registering%20for%20Kaanger%20Valley%20MUN%202027."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#5E9E22] text-white shadow-[0_12px_30px_rgba(94,158,34,0.4)] transition-all duration-300 hover:bg-[#4E861C] hover:scale-110"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);
