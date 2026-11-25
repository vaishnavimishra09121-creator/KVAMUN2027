import { useCallback } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Committees } from "@/components/landing/Committees";
import { WhyAttend } from "@/components/landing/WhyAttend";
import { Fees } from "@/components/landing/Fees";
import { RegisterForm } from "@/components/landing/RegisterForm";
import { CampusAmbassador } from "@/components/landing/CampusAmbassador";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

function App() {
  const scrollToRegister = useCallback(() => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="App font-body">
      <Navbar onRegister={scrollToRegister} />
      <Hero onRegister={scrollToRegister} />
      <Committees />
      <WhyAttend />
      <Fees onRegister={scrollToRegister} />
      <RegisterForm />
      <CampusAmbassador />
      <FAQ />
      <Footer />
      <WhatsAppFloat />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
