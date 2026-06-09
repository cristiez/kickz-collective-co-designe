@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --radius-3xl: calc(var(--radius) + 12px);

  --font-display: "Bebas Neue", "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-ring-offset-background: var(--background);
  --color-brand: var(--brand);
  --color-brand-foreground: var(--brand-foreground);
  --color-surface: var(--surface);
  --color-success: var(--success);

  --shadow-glow: 0 30px 80px -20px color-mix(in oklab, var(--brand) 50%, transparent);
  --shadow-card: 0 10px 40px -12px oklch(0 0 0 / 0.5);
}

:root {
  --radius: 0.5rem;
  --background: oklch(0.10 0.005 260);
  --foreground: oklch(0.97 0.005 90);
  --surface: oklch(0.14 0.008 260);
  --card: oklch(0.14 0.008 260);
  --card-foreground: oklch(0.97 0.005 90);
  --popover: oklch(0.14 0.008 260);
  --popover-foreground: oklch(0.97 0.005 90);
  --primary: oklch(0.97 0.005 90);
  --primary-foreground: oklch(0.10 0.005 260);
  --secondary: oklch(0.20 0.008 260);
  --secondary-foreground: oklch(0.97 0.005 90);
  --muted: oklch(0.20 0.008 260);
  --muted-foreground: oklch(0.60 0.02 260);
  --accent: oklch(0.22 0.01 260);
  --accent-foreground: oklch(0.97 0.005 90);
  --brand: oklch(0.82 0.18 85);
  --brand-foreground: oklch(0.10 0.005 260);
  --success: oklch(0.72 0.18 150);
  --destructive: oklch(0.62 0.24 27);
  --destructive-foreground: oklch(0.97 0.005 90);
  --border: oklch(1 0 0 / 0.07);
  --input: oklch(1 0 0 / 0.09);
  --ring: oklch(0.82 0.18 85);
}

@layer base {
  * { border-color: var(--color-border); }
  html, body { background-color: var(--color-background); color: var(--color-foreground); font-family: var(--font-sans); }
  h1, h2, h3, h4, h5 { font-family: var(--font-display); letter-spacing: 0.02em; }
  ::selection { background: var(--brand); color: var(--brand-foreground); }
}

@utility container-x { padding-inline: 1rem; @media (min-width: 768px){ padding-inline: 2rem; } @media (min-width:1280px){ padding-inline: 4rem; } }

/* Marquee animation */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 20s linear infinite;
}
