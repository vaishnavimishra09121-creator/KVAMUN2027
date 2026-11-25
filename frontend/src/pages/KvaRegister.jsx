import { Toaster } from "@/components/ui/sonner";
import { RegisterForm } from "@/components/landing/RegisterForm";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { Footer } from "@/components/landing/Footer";

export default function KvaRegister() {
  return (
    <div className="App font-body">
      <header className="bg-white border-b border-[#E5E5E5] py-4 px-6 md:px-12">
        <a href="/" data-testid="kva-back-home" className="font-display font-bold text-[#0B3D66] text-lg">
          KVMUN <span className="text-[#5E9E22]">2027</span>
        </a>
      </header>
      <RegisterForm kva />
      <Footer />
      <WhatsAppFloat />
      <Toaster position="top-center" richColors />
    </div>
  );
}
