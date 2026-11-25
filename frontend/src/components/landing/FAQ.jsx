import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Who can participate?",
    a: "Students from Class 6th through college are welcome. Whether it is your first MUN or your fifteenth, there is a committee for you.",
  },
  {
    q: "When and where is the conference?",
    a: "24th–25th April 2026 at Kaanger Valley Academy, Raipur, Chhattisgarh.",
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
];

export const FAQ = () => (
  <section id="faq" data-testid="faq-section" className="py-20 md:py-32 bg-white">
    <div className="max-w-3xl mx-auto px-6 md:px-12">
      <p className="text-sm tracking-[0.3em] uppercase text-[#2A9D8F] font-semibold mb-4">FAQ</p>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#03045E] tracking-tight">
        Before you raise a placard
      </h2>
      <Accordion type="single" collapsible className="mt-10" data-testid="faq-accordion">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-[#E5E5E5]">
            <AccordionTrigger
              data-testid={`faq-question-${i}`}
              className="text-left font-display text-lg font-semibold text-[#03045E] hover:text-[#0077B6] hover:no-underline"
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
