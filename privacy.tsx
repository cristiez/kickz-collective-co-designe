import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Elite Shoe Store" }] }),
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
    navigate({ to: "/dashboard" });
  };

  const google = async () => {
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: window.location.origin + "/dashboard" } });
  };

  return (
    <div className="container-x mx-auto max-w-md py-20">
      <h1 className="text-3xl font-display font-bold text-center">Welcome back</h1>
      <p className="text-center text-muted-foreground mt-2">Sign in to your Elite account.</p>
      <form onSubmit={submit} className="mt-8 space-y-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email" className="w-full h-12 px-4 rounded-md bg-surface border border-border focus:border-brand outline-none" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required placeholder="Password" className="w-full h-12 px-4 rounded-md bg-surface border border-border focus:border-brand outline-none" />
        <button disabled={loading} className="w-full h-12 rounded-md bg-brand text-brand-foreground font-semibold disabled:opacity-50">{loading ? "Signing in..." : "Sign in"}</button>
      </form>
      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><div className="flex-1 h-px bg-border" /> OR <div className="flex-1 h-px bg-border" /></div>
      <button onClick={google} className="w-full h-12 rounded-md border border-border font-semibold hover:bg-accent">Continue with Google</button>
      <p className="text-center mt-6 text-sm text-muted-foreground">No account? <Link to="/register" className="text-brand font-medium">Create one</Link></p>
    </div>
  );
}
