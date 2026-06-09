import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Category } from "@/lib/types";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Categories — Elite Shoe Store" }, { name: "description", content: "Shop sneakers by category." }] }),
  component: Categories,
});

function Categories() {
  const q = useQuery({ queryKey: ["categories"], queryFn: async () => (await supabase.from("categories").select("*")).data as Category[] });
  return (
    <div className="container-x mx-auto max-w-7xl py-16">
      <h1 className="text-5xl font-display font-bold">Shop by category</h1>
      <p className="text-muted-foreground mt-2">From running tracks to skate parks.</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(q.data ?? []).map((c) => (
          <Link key={c.id} to="/shop" search={{ category: c.slug }} className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface border border-border hover:border-brand transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-brand/30 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h2 className="text-2xl font-display font-bold">{c.name}</h2>
              <p className="text-sm text-muted-foreground mt-1">{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
