import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Elite Shoe Store" }, { name: "description", content: "Terms of using Elite Shoe Store." }] }),
  component: Terms,
});

function Terms() {
  return (
    <div className="container-x mx-auto max-w-3xl py-20">
      <h1 className="text-4xl font-display font-bold">Terms & Conditions</h1>
      <p className="text-sm text-muted-foreground mt-2">Last updated: June 2026</p>
      <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
        <section><h2 className="text-foreground font-semibold text-xl">1. Acceptance</h2><p>By using Elite Shoe Store, you agree to these terms. If you do not agree, please do not use the site.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">2. Products & pricing</h2><p>We try to ensure all product information is accurate. Prices and availability are subject to change without notice. We reserve the right to cancel orders with pricing errors.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">3. Orders</h2><p>An order constitutes an offer to purchase. We reserve the right to accept or decline any order for any reason.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">4. Returns</h2><p>Unworn items may be returned within 30 days. See our Returns Policy for details.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">5. Intellectual property</h2><p>All content on this site (text, images, design) is owned by Elite Shoe Store or its licensors and may not be reproduced without permission.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">6. Liability</h2><p>Elite is not liable for indirect or consequential damages arising from the use of our products or website.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">7. Governing law</h2><p>These terms are governed by the laws of the State of New York.</p></section>
      </div>
    </div>
  );
}
