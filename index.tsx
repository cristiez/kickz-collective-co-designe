import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ — Elite Shoe Store" },
    { name: "description", content: "Answers to common questions about shipping, returns, sizing, and authenticity." },
  ]}),
  component: FAQ,
});

const FAQS = [
  { q: "How fast is shipping?", a: "Most orders ship within 24 hours. Standard delivery is 2–5 business days in the US; expedited options are available at checkout." },
  { q: "Are all your products authentic?", a: "Yes — every pair is sourced directly from brands or authorized distributors and verified by our quality team before shipping." },
  { q: "What is your return policy?", a: "We offer a 30-day free return policy. Items must be unworn and in their original packaging." },
  { q: "How do I find the right size?", a: "Use the size selector on the product page or check our sizing guide. Unsure? Order two — keep one, return the other free of charge." },
  { q: "Do you ship internationally?", a: "Yes! We ship to over 50 countries. Customs duties may apply." },
  { q: "Can I track my order?", a: "Absolutely. You'll receive a tracking link via email as soon as your order ships." },
  { q: "Do you offer student discounts?", a: "Yes — verified students get 10% off. Use code STUDENT10 at checkout." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="container-x mx-auto max-w-3xl py-20">
      <h1 className="text-5xl font-display font-bold text-center">Frequently asked</h1>
      <p className="text-center text-muted-foreground mt-2">Everything you need to know.</p>
      <div className="mt-12 space-y-2">
        {FAQS.map((f, i) => (
          <div key={i} className="rounded-2xl bg-surface border border-border overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-semibold">
              {f.q}
              <ChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
