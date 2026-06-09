import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Elite Shoe Store" }] }),
  component: Register,
});

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: window.location.origin, data: { display_name: name } },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Account created — you're signed in");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="container-x mx-auto max-w-md py-20">
      <h1 className="text-3xl font-display font-bold text-center">Create your account</h1>
      <p className="text-center text-muted-foreground mt-2">Join Elite and get 20% off your first order.</p>
      <form onSubmit={submit} className="mt-8 space-y-3">
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Full name" className="w-full h-12 px-4 rounded-md bg-surface border border-border focus:border-brand outline-none" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="Email" className="w-full h-12 px-4 rounded-md bg-surface border border-border focus:border-brand outline-none" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} placeholder="Password (min 6 chars)" className="w-full h-12 px-4 rounded-md bg-surface border border-border focus:border-brand outline-none" />
        <button disabled={loading} className="w-full h-12 rounded-md bg-brand text-brand-foreground font-semibold disabled:opacity-50">{loading ? "Creating..." : "Create account"}</button>
      </form>
      <p className="text-center mt-6 text-sm text-muted-foreground">Already have one? <Link to="/login" className="text-brand font-medium">Sign in</Link></p>
    </div>
  );
}
