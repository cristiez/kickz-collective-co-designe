import { Link, useRouter } from "@tanstack/react-router";
import { ShoppingBag, User, Search, Menu, X, Heart, LogOut, Zap } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/brands", label: "Brands" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { count } = useCart();
  const { user, isAdmin, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand text-brand-foreground text-xs font-semibold py-2 text-center tracking-wider uppercase">
        🔥 Free shipping over $100 · Use code <span className="font-bold underline">NEW20</span> for 20% off your first order
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/90 border-b border-border">
        <div className="container-x mx-auto max-w-7xl flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="h-9 w-9 rounded bg-brand grid place-items-center group-hover:scale-105 transition-transform">
              <Zap className="h-5 w-5 text-brand-foreground fill-current" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-widest text-foreground">KICKZ</span>
              <span className="text-[9px] tracking-[0.3em] text-muted-foreground uppercase">Collective</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "text-brand" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
                className="px-4 py-2 text-sm font-medium transition-colors tracking-wide uppercase text-xs"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => router.navigate({ to: "/shop" })}
              className="hidden md:grid h-9 w-9 place-items-center rounded hover:bg-accent transition-colors"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            {user && (
              <Link to="/dashboard" className="hidden md:grid h-9 w-9 place-items-center rounded hover:bg-accent transition-colors" aria-label="Wishlist">
                <Heart className="h-4 w-4" />
              </Link>
            )}
            <Link to="/cart" className="relative h-9 w-9 grid place-items-center rounded hover:bg-accent transition-colors" aria-label="Cart">
              <ShoppingBag className="h-4 w-4" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-brand text-brand-foreground text-[10px] font-bold grid place-items-center">
                  {count}
                </span>
              )}
            </Link>
            {user ? (
              <>
                <Link to={isAdmin ? "/admin" : "/dashboard"} className="hidden md:grid h-9 w-9 place-items-center rounded hover:bg-accent" aria-label="Account">
                  <User className="h-4 w-4" />
                </Link>
                <button onClick={() => signOut()} className="hidden md:grid h-9 w-9 place-items-center rounded hover:bg-accent" aria-label="Sign out">
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <Link to="/login" className="hidden md:inline-flex h-9 px-4 items-center rounded bg-brand text-brand-foreground text-xs font-bold uppercase tracking-wider hover:bg-brand/90 transition-colors ml-2">
                Sign in
              </Link>
            )}
            <button className="lg:hidden h-9 w-9 grid place-items-center rounded hover:bg-accent" onClick={() => setOpen((v) => !v)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
            <nav className="container-x mx-auto max-w-7xl py-4 flex flex-col gap-1">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className={cn("px-4 py-3 rounded text-sm font-medium hover:bg-accent uppercase tracking-wider text-xs")}
                >
                  {n.label}
                </Link>
              ))}
              <div className="mt-2 pt-2 border-t border-border">
                {!user ? (
                  <Link to="/login" onClick={() => setOpen(false)} className="px-4 py-3 rounded text-sm font-medium hover:bg-accent block">Sign in</Link>
                ) : (
                  <button onClick={() => { setOpen(false); signOut(); }} className="text-left w-full px-4 py-3 rounded text-sm font-medium hover:bg-accent">Sign out</button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
