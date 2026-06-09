import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/ProductCard";
import type { Product, Brand, Category } from "@/lib/types";
import { Grid3x3, List, Search, X } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Sneakers — Elite Shoe Store" },
      { name: "description", content: "Browse our full collection of premium sneakers. Filter by brand, size, color, and price." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({
    brand: typeof s.brand === "string" ? s.brand : undefined,
    category: typeof s.category === "string" ? s.category : undefined,
    q: typeof s.q === "string" ? s.q : undefined,
  }),
  component: Shop,
});

const SIZES = [6, 7, 8, 9, 10, 11, 12];
const COLORS = ["Black", "White", "Red", "Blue", "Green", "Grey", "Beige", "Navy", "Olive"];
const SORTS = [
  { v: "new", l: "Newest" }, { v: "price-asc", l: "Price: Low to High" },
  { v: "price-desc", l: "Price: High to Low" }, { v: "rating", l: "Top Rated" },
];
const PER_PAGE = 12;

function Shop() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("new");
  const [page, setPage] = useState(1);
  const [brand, setBrand] = useState<string | undefined>(search.brand);
  const [category, setCategory] = useState<string | undefined>(search.category);
  const [q, setQ] = useState(search.q ?? "");
  const [size, setSize] = useState<number | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [priceMax, setPriceMax] = useState(300);

  const brandsQ = useQuery({ queryKey: ["brands"], queryFn: async () => (await supabase.from("brands").select("*")).data as Brand[] });
  const catsQ = useQuery({ queryKey: ["categories"], queryFn: async () => (await supabase.from("categories").select("*")).data as Category[] });

  const productsQ = useQuery({
    queryKey: ["products", brand, category, q, sort],
    queryFn: async () => {
      let qb = supabase.from("products").select("*, brands(name,slug), categories(name,slug)");
      if (brand) qb = qb.eq("brands.slug", brand);
      if (category) qb = qb.eq("categories.slug", category);
      if (q) qb = qb.ilike("name", `%${q}%`);
      if (sort === "price-asc") qb = qb.order("price", { ascending: true });
      else if (sort === "price-desc") qb = qb.order("price", { ascending: false });
      else if (sort === "rating") qb = qb.order("rating", { ascending: false });
      else qb = qb.order("created_at", { ascending: false });
      const { data } = await qb;
      let arr = (data ?? []) as Product[];
      if (brand) arr = arr.filter((p) => p.brands?.slug === brand);
      if (category) arr = arr.filter((p) => p.categories?.slug === category);
      return arr;
    },
  });

  const filtered = useMemo(() => {
    let arr = productsQ.data ?? [];
    if (size) arr = arr.filter((p) => p.sizes.includes(size));
    if (color) arr = arr.filter((p) => p.colors.includes(color));
    arr = arr.filter((p) => p.price <= priceMax);
    return arr;
  }, [productsQ.data, size, color, priceMax]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const reset = () => { setBrand(undefined); setCategory(undefined); setSize(null); setColor(null); setPriceMax(300); setQ(""); navigate({ to: "/shop", search: {} }); };

  return (
    <div className="container-x mx-auto max-w-7xl py-12">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-display font-bold">Shop All Sneakers</h1>
        <p className="text-muted-foreground mt-2">{filtered.length} products</p>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        {/* Filters */}
        <aside className="space-y-6">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Search</label>
            <div className="mt-2 relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="w-full h-10 pl-9 pr-3 rounded-md bg-surface border border-border focus:border-brand outline-none text-sm" />
            </div>
          </div>

          <FilterGroup label="Brand">
            <div className="space-y-1">
              {(brandsQ.data ?? []).map((b) => (
                <button key={b.id} onClick={() => setBrand(brand === b.slug ? undefined : b.slug)} className={`w-full text-left px-3 py-1.5 rounded-md text-sm ${brand === b.slug ? "bg-brand text-brand-foreground" : "hover:bg-accent"}`}>
                  {b.name}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label="Category">
            <div className="space-y-1">
              {(catsQ.data ?? []).map((c) => (
                <button key={c.id} onClick={() => setCategory(category === c.slug ? undefined : c.slug)} className={`w-full text-left px-3 py-1.5 rounded-md text-sm ${category === c.slug ? "bg-brand text-brand-foreground" : "hover:bg-accent"}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label={`Price · up to $${priceMax}`}>
            <input type="range" min={50} max={300} step={10} value={priceMax} onChange={(e) => setPriceMax(+e.target.value)} className="w-full accent-[var(--brand)]" />
          </FilterGroup>

          <FilterGroup label="Size">
            <div className="grid grid-cols-4 gap-1.5">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(size === s ? null : s)} className={`h-9 rounded-md text-sm border ${size === s ? "bg-brand text-brand-foreground border-brand" : "border-border hover:border-foreground"}`}>{s}</button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup label="Color">
            <div className="flex flex-wrap gap-1.5">
              {COLORS.map((c) => (
                <button key={c} onClick={() => setColor(color === c ? null : c)} className={`px-3 h-8 rounded-full text-xs border ${color === c ? "bg-brand text-brand-foreground border-brand" : "border-border hover:border-foreground"}`}>{c}</button>
              ))}
            </div>
          </FilterGroup>

          <button onClick={reset} className="w-full h-10 rounded-md border border-border hover:bg-accent text-sm font-medium flex items-center justify-center gap-2"><X className="h-3 w-3" /> Reset filters</button>
        </aside>

        {/* Products */}
        <div>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div className="flex gap-1 p-1 rounded-md bg-surface border border-border">
              <button onClick={() => setView("grid")} className={`h-8 w-8 grid place-items-center rounded ${view === "grid" ? "bg-accent" : ""}`}><Grid3x3 className="h-4 w-4" /></button>
              <button onClick={() => setView("list")} className={`h-8 w-8 grid place-items-center rounded ${view === "list" ? "bg-accent" : ""}`}><List className="h-4 w-4" /></button>
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 px-3 rounded-md bg-surface border border-border text-sm">
              {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
            </select>
          </div>

          {productsQ.isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">{Array.from({length:6}).map((_,i)=><div key={i} className="aspect-[3/4] rounded-2xl bg-surface animate-pulse" />)}</div>
          ) : slice.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground">No products match your filters.</div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {slice.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          ) : (
            <div className="space-y-4">
              {slice.map((p) => (
                <Link key={p.id} to="/products/$slug" params={{ slug: p.slug }} className="flex gap-4 p-3 rounded-2xl bg-surface border border-border hover:border-brand transition-all">
                  <img src={p.images[0]} alt={p.name} className="h-32 w-32 rounded-lg object-cover" />
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground uppercase">{p.brands?.name}</div>
                    <div className="font-display font-semibold">{p.name}</div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                    <div className="mt-2 font-bold">${p.price.toFixed(2)}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex justify-center gap-1 mt-10">
              {Array.from({ length: pages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`h-9 w-9 rounded-md ${page === i + 1 ? "bg-brand text-brand-foreground" : "border border-border hover:bg-accent"}`}>
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</div>
      {children}
    </div>
  );
}
