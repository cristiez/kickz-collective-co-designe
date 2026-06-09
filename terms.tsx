import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Elite Shoe Store" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, discount, shipping, total, coupon, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to complete checkout");
      navigate({ to: "/login" });
      return;
    }
    if (items.length === 0) return;
    const fd = new FormData(e.currentTarget);
    const ship: Record<string, string> = {
      fullName: String(fd.get("fullName") ?? ""), address: String(fd.get("address") ?? ""),
      city: String(fd.get("city") ?? ""), state: String(fd.get("state") ?? ""),
      zip: String(fd.get("zip") ?? ""), country: String(fd.get("country") ?? ""),
      phone: String(fd.get("phone") ?? ""),
    };
    setSubmitting(true);
    const { data: order, error } = await supabase.from("orders").insert({
      user_id: user.id, status: "paid", subtotal, shipping, discount, total,
      shipping_address: ship, billing_address: ship,
      payment_method: "card", coupon_code: coupon,
    }).select().single();
    if (error || !order) { toast.error("Failed to place order"); setSubmitting(false); return; }
    await supabase.from("order_items").insert(items.map((i) => ({
      order_id: order.id, product_id: i.productId, product_name: i.name, product_image: i.image,
      unit_price: i.price, quantity: i.quantity, size: i.size, color: i.color,
    })));
    setDone(order.id);
    clear();
    setSubmitting(false);
  };

  if (done) {
    return (
      <div className="container-x mx-auto max-w-2xl py-32 text-center">
        <CheckCircle2 className="h-16 w-16 text-success mx-auto" />
        <h1 className="mt-6 text-4xl font-display font-bold">Order confirmed</h1>
        <p className="mt-2 text-muted-foreground">Order #{done.slice(0,8)} placed. We'll email you tracking soon.</p>
        <div className="mt-8 flex gap-3 justify-center">
          <Link to="/dashboard" className="h-11 px-6 inline-flex items-center rounded-md bg-brand text-brand-foreground font-semibold">View orders</Link>
          <Link to="/shop" className="h-11 px-6 inline-flex items-center rounded-md border border-border font-semibold">Keep shopping</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return <div className="container-x mx-auto max-w-3xl py-32 text-center">
      <p className="text-muted-foreground">Your cart is empty.</p>
      <Link to="/shop" className="mt-6 inline-flex h-11 px-6 items-center rounded-md bg-brand text-brand-foreground font-semibold">Shop now</Link>
    </div>;
  }

  return (
    <div className="container-x mx-auto max-w-7xl py-16">
      <h1 className="text-4xl font-display font-bold mb-8">Checkout</h1>
      <form onSubmit={onSubmit} className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="space-y-8">
          <Card title="Contact">
            <Input name="email" type="email" defaultValue={user?.email ?? ""} placeholder="Email" required />
            <Input name="phone" placeholder="Phone" required />
          </Card>

          <Card title="Shipping address">
            <Input name="fullName" placeholder="Full name" required />
            <Input name="address" placeholder="Street address" required />
            <div className="grid grid-cols-2 gap-3">
              <Input name="city" placeholder="City" required />
              <Input name="state" placeholder="State" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input name="zip" placeholder="ZIP" required />
              <Input name="country" placeholder="Country" defaultValue="USA" required />
            </div>
          </Card>

          <Card title="Payment (demo)">
            <Input name="card" placeholder="Card number" defaultValue="4242 4242 4242 4242" required />
            <div className="grid grid-cols-2 gap-3">
              <Input name="exp" placeholder="MM/YY" defaultValue="12/28" required />
              <Input name="cvc" placeholder="CVC" defaultValue="123" required />
            </div>
            <p className="text-xs text-muted-foreground">No real charge — demo store.</p>
          </Card>
        </div>

        <aside>
          <div className="sticky top-24 p-6 rounded-2xl bg-surface border border-border">
            <h3 className="font-display font-semibold mb-4">Order summary</h3>
            <div className="space-y-3 mb-4 max-h-64 overflow-auto">
              {items.map((i) => (
                <div key={`${i.productId}-${i.size}-${i.color}`} className="flex gap-3 text-sm">
                  <img src={i.image} alt="" className="h-12 w-12 rounded object-cover" />
                  <div className="flex-1">
                    <div className="font-medium line-clamp-1">{i.name}</div>
                    <div className="text-xs text-muted-foreground">{i.color} · {i.size} · ×{i.quantity}</div>
                  </div>
                  <div className="font-semibold">${(i.price*i.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
            {discount > 0 && <Row label={`Discount`} value={`−$${discount.toFixed(2)}`} />}
            <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
            <div className="border-t border-border my-3" />
            <Row label="Total" value={`$${total.toFixed(2)}`} bold />
            <button disabled={submitting} className="mt-5 w-full h-12 rounded-md bg-brand text-brand-foreground font-semibold disabled:opacity-50">
              {submitting ? "Placing order..." : `Place order · $${total.toFixed(2)}`}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
      <h3 className="font-display font-semibold">{title}</h3>
      {children}
    </div>
  );
}
function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="w-full h-11 px-3 rounded-md bg-background border border-border focus:border-brand outline-none text-sm" />;
}
function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return <div className={`flex justify-between text-sm py-1 ${bold ? "text-lg font-bold" : ""}`}><span className={bold?"":"text-muted-foreground"}>{label}</span><span>{value}</span></div>;
}
