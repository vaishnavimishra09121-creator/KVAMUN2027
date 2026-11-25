import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Who can participate?",
    a: "Students from Class 6th through college are welcome. Whether it is your first MUN or your fifteenth, there is a committee for you — and first-timers get preparatory mock sessions. New to MUN? Visit our MUN guide at model-un-hub-5.emergent.host to learn the rules and procedure.",
  },
  {
    q: "When and where is the conference?",
    a: "24th–25th April 2027 at Kaanger Valley Academy, Raipur, Chhattisgarh.",
  },
  {
    q: "What is the registration fee?",
    a: "The early bird delegate fee is ₹1199. If your school or college has shared an institutional code with you, enter it in the registration form for an instant discount.",
  },
  {
    q: "How do I pay?",
    a: "Online payment is being enabled on the website. For now, submit the registration form and our team will share payment details with you on WhatsApp.",
  },
  {
    q: "What is the CCC committee?",
    a: "The Continuous Crisis Committee agenda is classified — details are revealed only to registered delegates. Expect fast-moving crises and high stakes.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes — every delegate receives an official certificate of merit, and outstanding delegates across committees win cash prizes.",
  },
  {
    q: "How do I contact the team?",
    a: "WhatsApp us on +91 91795 83102 or email your enquiry to kvamun2.0@gmail.com — we reply within a day.",
  },
];

export const FAQ = () => (
  <section id="faq" data-testid="faq-section" className="py-20 md:py-32 bg-white">
    <div className="max-w-3xl mx-auto px-6 md:px-12">
      <p className="text-sm tracking-[0.3em] uppercase text-[#5E9E22] font-semibold mb-4">FAQ</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3D66] tracking-tight">
        Before you raise a placard
      </h2>
      <Accordion type="single" collapsible className="mt-10" data-testid="faq-accordion">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-[#E5E5E5]">
            <AccordionTrigger
              data-testid={`faq-question-${i}`}
              className="text-left font-display text-lg font-semibold text-[#0B3D66] hover:text-[#1D9BD8] hover:no-underline"
            >
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-[#4A4E69] leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
