import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Elite Shoe Store" }, { name: "description", content: "How we collect, use, and protect your data." }] }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="container-x mx-auto max-w-3xl py-20 prose prose-invert">
      <h1 className="text-4xl font-display font-bold">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mt-2">Last updated: June 2026</p>
      <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
        <section><h2 className="text-foreground font-semibold text-xl">1. Information we collect</h2><p>We collect information you provide directly — such as your name, email, shipping address, and payment details — and information automatically collected as you use our site (device info, IP, browsing patterns).</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">2. How we use it</h2><p>To process orders, deliver products, provide customer service, send order updates, and (with consent) marketing communications.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">3. Sharing</h2><p>We share data only with service providers required to fulfil your order (carriers, payment processors) and never sell your data.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">4. Cookies</h2><p>We use cookies for essential functionality, analytics, and personalization. Manage preferences anytime in your browser.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">5. Your rights</h2><p>You may request access, correction, or deletion of your personal data at any time by emailing privacy@eliteshoes.com.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">6. Security</h2><p>All payment transactions are encrypted in transit (TLS 1.3) and stored using industry-standard tokenization.</p></section>
        <section><h2 className="text-foreground font-semibold text-xl">7. Contact</h2><p>Questions? Email privacy@eliteshoes.com.</p></section>
      </div>
    </div>
  );
}
