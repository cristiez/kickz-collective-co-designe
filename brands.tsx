import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";
import { Layout } from "@/components/Layout";
import { Toaster } from "sonner";

function NotFoundComponent() {
  return (
    <Layout>
      <div className="container-x mx-auto max-w-3xl py-32 text-center">
        <h1 className="text-8xl font-display font-bold text-brand">404</h1>
        <h2 className="mt-4 text-2xl font-display font-semibold">Page not found</h2>
        <p className="mt-2 text-muted-foreground">This page laced up and walked away.</p>
        <a href="/" className="mt-8 inline-flex h-11 px-6 items-center rounded-md bg-brand text-brand-foreground font-medium">Back home</a>
      </div>
    </Layout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <Layout>
      <div className="container-x mx-auto max-w-3xl py-32 text-center">
        <h1 className="text-3xl font-display font-bold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="h-10 px-5 rounded-md bg-brand text-brand-foreground font-medium">Try again</button>
          <a href="/" className="h-10 px-5 rounded-md border border-border inline-flex items-center font-medium">Go home</a>
        </div>
      </div>
    </Layout>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Elite Shoe Store — Premium Sneakers" },
      { name: "description", content: "Shop premium sneakers from Nike, Adidas, Puma, New Balance, Reebok, Converse and Vans." },
      { property: "og:title", content: "Elite Shoe Store — Premium Sneakers" },
      { property: "og:description", content: "Premium sneakers from the world's most iconic brands." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <Layout>
            <Outlet />
          </Layout>
          <Toaster theme="dark" position="top-right" richColors />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
