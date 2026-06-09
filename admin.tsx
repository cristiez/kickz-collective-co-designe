import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/ProductCard";
import type { Brand, Product } from "@/lib/types";

export const Route = createFileRoute("/brands/$slug")({
  component: BrandPage,
});

function BrandPage() {
  const { slug } = Route.useParams();
  const brandQ = useQuery({ queryKey: ["brand", slug], queryFn: async () => (await supabase.from("brands").select("*").eq("slug", slug).maybeSingle()).data as Brand | null });
  const prodQ = useQuery({
    queryKey: ["brand-products", slug],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*, brands!inner(name,slug)").eq("brands.slug", slug);
      return ((data ?? []) as Product[]).filter((p) => p.brands?.slug === slug);
    },
  });
  return (
    <div className="container-x mx-auto max-w-7xl py-16">
      <h1 className="text-5xl font-display font-bold">{brandQ.data?.name ?? "Brand"}</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl">{brandQ.data?.description}</p>
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(prodQ.data ?? []).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
