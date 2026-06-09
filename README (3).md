import { createFileRoute } from "@tanstack/react-router";
import { Award, Heart, Users, Globe, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Kickz Collective" },
      { name: "description", content: "Kickz Collective is built by sneakerheads for sneaker lovers. Learn our story." },
    ],
  }),
  component: About,
});

const PILLARS = [
  { Icon: Award, t: "100% Authentic", s: "Every pair verified by our experts before it ships." },
  { Icon: Heart, t: "Curated Picks", s: "We handpick only the models worth your shelf space." },
  { Icon: Users, t: "250K+ Members", s: "A global community of sneaker enthusiasts." },
  { Icon: Globe, t: "Worldwide Shipping", s: "We deliver to 80+ countries, fast." },
];

function About() {
  return (
    <div>
      {/* Hero */}
      <section className="container-x mx-auto max-w-7xl py-20 lg:py-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand/30 bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-8">
            <Zap className="h-3 w-3 fill-current" /> Est. 2018
          </div>
          <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-wide uppercase">
            Built by<br />sneakerheads,<br /><span className="text-brand">for sneakerheads.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Kickz Collective was founded with a single mission: make it effortless to find your next favorite pair — without compromising on authenticity or service.
          </p>
        </div>
      </section>

      {/* Wide image */}
      <section className="container-x mx-auto max-w-7xl">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600"
            alt="Store interior"
            className="w-full aspect-[21/9] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-10">
            <div className="font-display text-5xl tracking-wide text-foreground uppercase">Our Story</div>
          </div>
        </div>
      </section>

      {/* Story + pillars */}
      <section className="container-x mx-auto max-w-7xl py-20 lg:py-28 grid md:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-muted-foreground leading-relaxed text-base">
            What started as a small storefront in Brooklyn is now a global destination for premium footwear. We curate every model in our collection, partner directly with brands, and verify every pair before it ships.
          </p>
          <p className="mt-5 text-muted-foreground leading-relaxed text-base">
            We believe great shoes shouldn't be hard to find. Whether you're chasing a PR on the road or making a statement on the street, Kickz Collective is your home base.
          </p>
          <p className="mt-5 text-muted-foreground leading-relaxed text-base">
            Every release we carry has been worn, tested, and loved by our team before it hits our shelves. That's our promise to you.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {PILLARS.map(({ Icon, t, s }) => (
            <div key={t} className="p-6 rounded-xl bg-surface border border-border hover:border-brand/40 transition-colors">
              <div className="h-10 w-10 rounded bg-brand/10 grid place-items-center mb-4">
                <Icon className="h-5 w-5 text-brand" />
              </div>
              <div className="font-display text-lg tracking-wide uppercase">{t}</div>
              <div className="text-sm text-muted-foreground mt-2 leading-relaxed">{s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team image strip */}
      <section className="container-x mx-auto max-w-7xl mb-20">
        <div className="grid grid-cols-3 gap-4">
          {[
            "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600",
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
          ].map((src, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden bg-surface">
              <img src={src} alt="Sneaker culture" className="h-full w-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
