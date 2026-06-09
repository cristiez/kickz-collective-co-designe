import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart-context";
import { Trash2, ArrowRight, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — Elite Shoe Store" }] }),
  component: Cart,
});

function Cart() {
  const { items, remove, setQty, subtotal, applyCoupon, coupon, discount, shipping, total } = useCart();
  const [code, setCode] = useState("");
  const [zip, setZip] = useState("");
  const [shipEst, setShipEst] = useState<number | null>(null);

  return (
    <div className="container-x mx-auto max-w-7xl py-16">
      <h1 className="text-4xl font-display font-bold mb-8">Your cart</h1>
      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Link to="/shop" className="mt-6 inline-flex h-11 px-6 items-center rounded-md bg-brand text-brand-foreground font-semibold">Start shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-3">
            {items.map((i) => (
              <div key={`${i.productId}-${i.size}-${i.color}`} className="flex gap-4 p-4 rounded-2xl bg-surface border border-border">
                <img src={i.image} alt={i.name} className="h-24 w-24 rounded-lg object-cover" />
                <div className="flex-1">
                  <Link to="/products/$slug" params={{ slug: i.slug }} className="font-display font-semibold hover:text-brand">{i.name}</Link>
                  <div className="text-xs text-muted-foreground mt-1">Size {i.size} · {i.color}</div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center border border-border rounded-md h-8">
                      <button onClick={() => setQty(i.productId, i.size, i.color, i.quantity - 1)} className="w-8">−</button>
                      <div className="w-8 text-center text-sm">{i.quantity}</div>
                      <button onClick={() => setQty(i.productId, i.size, i.color, i.quantity + 1)} className="w-8">+</button>
                    </div>
                    <button onClick={() => remove(i.productId, i.size, i.color)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="font-bold">${(i.price * i.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h3 className="font-display font-semibold mb-4">Order summary</h3>
              <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              {discount > 0 && <Row label={`Discount (${coupon})`} value={`−$${discount.toFixed(2)}`} accent />}
              <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
              <div className="border-t border-border my-3" />
              <Row label="Total" value={`$${total.toFixed(2)}`} bold />
              <Link to="/checkout" className="mt-5 w-full h-11 inline-flex items-center justify-center gap-2 rounded-md bg-brand text-brand-foreground font-semibold">
                Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border">
              <div className="flex items-center gap-2 mb-3 text-sm font-semibold"><Tag className="h-4 w-4" /> Have a coupon?</div>
              <div className="flex gap-2">
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="ELITE10" className="flex-1 h-10 px-3 rounded-md bg-background border border-border text-sm" />
                <button onClick={() => { const r = applyCoupon(code); r.ok ? toast.success(r.message) : toast.error(r.message); }} className="h-10 px-4 rounded-md bg-foreground text-background text-sm font-semibold">Apply</button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Try ELITE10, NEW20 or SHOES15</p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-border">
              <div className="text-sm font-semibold mb-3">Estimate shipping</div>
              <div className="flex gap-2">
                <input value={zip} onChange={(e) => setZip(e.target.value)} placeholder="ZIP code" className="flex-1 h-10 px-3 rounded-md bg-background border border-border text-sm" />
                <button onClick={() => setShipEst(subtotal > 100 ? 0 : 12)} className="h-10 px-4 rounded-md border border-border text-sm">Calculate</button>
              </div>
              {shipEst !== null && <p className="text-xs text-muted-foreground mt-2">Estimated shipping to {zip}: {shipEst === 0 ? "Free" : `$${shipEst}`}</p>}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  return (
    <div className={`flex justify-between text-sm py-1 ${bold ? "text-lg font-bold" : ""} ${accent ? "text-success" : ""}`}>
      <span className={bold ? "" : "text-muted-foreground"}>{label}</span>
      <span>{value}</span>
    </div>
  );
}
