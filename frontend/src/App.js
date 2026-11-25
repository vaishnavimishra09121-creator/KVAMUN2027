import { useCallback } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Committees } from "@/components/landing/Committees";
import { WhyAttend } from "@/components/landing/WhyAttend";
import { Gallery } from "@/components/landing/Gallery";
import { Fees } from "@/components/landing/Fees";
import { RegisterForm } from "@/components/landing/RegisterForm";
import { CampusAmbassador } from "@/components/landing/CampusAmbassador";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import Admin from "@/pages/Admin";

function Landing() {
  const scrollToRegister = useCallback(() => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="App font-body">
      <Navbar onRegister={scrollToRegister} />
      <Hero onRegister={scrollToRegister} />
      <Committees />
      <WhyAttend />
      <Gallery />
      <Fees onRegister={scrollToRegister} />
      <RegisterForm />
      <CampusAmbassador />
      <FAQ />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}

export default App;
