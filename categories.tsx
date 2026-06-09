import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us — Elite Shoe Store" },
    { name: "description", content: "Get in touch with our team. We're here 7 days a week." },
  ]}),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-x mx-auto max-w-6xl py-20 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="text-5xl font-display font-bold">Let's talk.</h1>
        <p className="mt-4 text-muted-foreground">We typically reply within an hour.</p>
        <div className="mt-8 space-y-4">
          {[
            { Icon: Mail, t: "Email", v: "hello@eliteshoes.com" },
            { Icon: Phone, t: "Phone", v: "+1 (555) 123-9876" },
            { Icon: MapPin, t: "HQ", v: "120 Atlantic Ave, Brooklyn NY" },
          ].map(({ Icon, t, v }) => (
            <div key={t} className="flex items-start gap-3">
              <div className="h-10 w-10 grid place-items-center rounded-md bg-surface border border-border"><Icon className="h-4 w-4 text-brand" /></div>
              <div><div className="text-xs uppercase text-muted-foreground">{t}</div><div className="font-medium">{v}</div></div>
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success("Message sent — we'll be in touch."); }} className="p-8 rounded-2xl bg-surface border border-border space-y-3">
        <input required placeholder="Name" className="w-full h-12 px-4 rounded-md bg-background border border-border focus:border-brand outline-none" />
        <input required type="email" placeholder="Email" className="w-full h-12 px-4 rounded-md bg-background border border-border focus:border-brand outline-none" />
        <input required placeholder="Subject" className="w-full h-12 px-4 rounded-md bg-background border border-border focus:border-brand outline-none" />
        <textarea required rows={5} placeholder="Message" className="w-full p-4 rounded-md bg-background border border-border focus:border-brand outline-none resize-none" />
        <button className="w-full h-12 rounded-md bg-brand text-brand-foreground font-semibold">Send message</button>
      </form>
    </div>
  );
}
