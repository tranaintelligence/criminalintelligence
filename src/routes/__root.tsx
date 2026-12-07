import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  isRedirect,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { StatutoryDisclaimerModal } from "@/components/StatutoryDisclaimerModal";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  if (isRedirect(error)) {
    throw error;
  }
  console.error(error);
  const router = useRouter();

  const isModuleLoadError = /failed to fetch dynamically imported module|importing a module script failed|failed to load module script/i.test(
    error instanceof Error ? error.message : String(error)
  );

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  useEffect(() => {
    if (!isModuleLoadError || typeof window === "undefined") return;

    const recoveryKey = `trana_module_load_recovery:${window.location.pathname}`;
    try {
      if (window.sessionStorage.getItem(recoveryKey)) return;
      window.sessionStorage.setItem(recoveryKey, "1");
    } catch {
      return;
    }

    void (async () => {
      try {
        const registrations = await navigator.serviceWorker?.getRegistrations();
        await Promise.all(
          (registrations || [])
            .filter((registration) => new URL(registration.scope).pathname === "/")
            .map((registration) => registration.unregister())
        );

        if ("caches" in window) {
          const cacheNames = await window.caches.keys();
          await Promise.all(
            cacheNames
              .filter((cacheName) => cacheName.startsWith("trana-pwa-"))
              .map((cacheName) => window.caches.delete(cacheName))
          );
        }
      } catch {
        // Retry with a normal network reload even if cache cleanup is unavailable.
      }

      window.location.reload();
    })();
  }, [isModuleLoadError]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        {error ? (
          <p className="mt-3 max-w-sm mx-auto text-xs text-muted-foreground/60 font-mono break-words">
            {error instanceof Error ? error.message : String(error)}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0A0A0C" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "TRANA" },
      { name: "application-name", content: "TRANA" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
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
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen border-l border-r border-black">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function GlobalAnnouncementBanner() {
  const [banner, setBanner] = useState<{ enabled: boolean; text: string } | null>(null);

  useEffect(() => {
    function loadBanner() {
      try {
        const stored = localStorage.getItem("trana_announcement_banner");
        if (stored) {
          setBanner(JSON.parse(stored));
        }
      } catch {
        // ignore
      }
    }
    loadBanner();
    window.addEventListener("trana-announcement-change", loadBanner);
    window.addEventListener("storage", loadBanner);
    return () => {
      window.removeEventListener("trana-announcement-change", loadBanner);
      window.removeEventListener("storage", loadBanner);
    };
  }, []);

  if (!banner?.enabled || !banner?.text) return null;

  return (
    <div className="bg-white text-black px-4 py-2 text-center text-xs font-mono tracking-wider border-b border-neutral-300 z-50 sticky top-0 flex items-center justify-center gap-2 shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
      <span>{banner.text}</span>
    </div>
  );
}

function ScrollToTopOnOpen() {
  const router = useRouter();
  const pathname = router.state.location.pathname;

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    try {
      sessionStorage.removeItem("tsr-scroll-restoration-v1_3");
    } catch {
      // ignore
    }

    // Force scroll to top on initial website open and route changes
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });

    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 100);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [pathname]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTopOnOpen />
      <GlobalAnnouncementBanner />
      <StatutoryDisclaimerModal />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
