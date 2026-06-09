import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Product } from "@/lib/types";

export function ProductCard({ p }: { p: Product }) {
  const onSale = p.compare_at_price && p.compare_at_price > p.price;
  return (
    <Link
      to="/products/$slug"
      params={{ slug: p.slug }}
      className="group block rounded-xl overflow-hidden bg-surface border border-border hover:border-brand/60 transition-all hover:shadow-card hover:-translate-y-1 duration-300"
    >
      <div className="relative aspect-square bg-accent overflow-hidden">
        <img
          src={p.images[0]}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {p.is_new && <span className="px-2 py-0.5 rounded bg-brand text-brand-foreground text-[10px] font-bold uppercase tracking-wider">New</span>}
          {p.is_bestseller && <span className="px-2 py-0.5 rounded bg-foreground text-background text-[10px] font-bold uppercase tracking-wider">Hot</span>}
          {onSale && <span className="px-2 py-0.5 rounded bg-success text-background text-[10px] font-bold uppercase tracking-wider">Sale</span>}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1 uppercase tracking-wider">
          <span>{p.brands?.name ?? ""}</span>
          <span className="text-brand">·</span>
          <Star className="h-3 w-3 fill-brand text-brand" />
          <span>{p.rating}</span>
        </div>
        <h3 className="font-display text-lg leading-tight line-clamp-1 tracking-wide">{p.name}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-bold text-base">${p.price.toFixed(2)}</span>
          {onSale && <span className="text-xs text-muted-foreground line-through">${p.compare_at_price!.toFixed(2)}</span>}
        </div>
      </div>
    </Link>
  );
}
