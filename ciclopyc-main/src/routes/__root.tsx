import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "@fontsource-variable/bricolage-grotesque";
import { Toaster } from "@/components/ui/sonner";
import { CookieConsent } from "@/components/cookie-consent";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageToggle } from "@/components/language-toggle";
import { LanguageProvider } from "@/lib/language";
import { useLanguage } from "@/lib/language-context";

import appCss from "../styles.css?url";
import favicon from "../assets/favicon.svg";
import { reportLovableError } from "../lib/lovable-error-reporting";

const ROUTE_LOADING_BACKGROUND = "#ffffff";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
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
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
      },
      { name: "author", content: "CICLOPYC" },
      { property: "og:site_name", content: "CICLOPYC" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/svg+xml", href: favicon },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <LanguageProvider>
      <RootContent />
    </LanguageProvider>
  );
}

function RootContent() {
  const { queryClient } = Route.useRouteContext();
  const { language } = useLanguage();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });
  const locationKey = `${pathname}${hash}`;
  const routeContentRef = useRef<HTMLDivElement>(null);
  const previousLocationKey = useRef(locationKey);
  const previousAnimatedPathname = useRef(pathname);
  const [routeLoading, setRouteLoading] = useState(false);
  const locationHasChanged = previousLocationKey.current !== locationKey;

  useEffect(() => {
    if (previousLocationKey.current === locationKey) return;
    previousLocationKey.current = locationKey;
    setRouteLoading(true);
    const timer = window.setTimeout(() => setRouteLoading(false), 760);
    return () => window.clearTimeout(timer);
  }, [locationKey, pathname]);

  useEffect(() => {
    const routeContent = routeContentRef.current;
    if (!routeContent) return;

    let timer: number | null = null;
    let readyToAnimate = previousAnimatedPathname.current === pathname;
    const shouldWaitForRouteLoader = previousAnimatedPathname.current !== pathname;
    const animateRouteContent = () => {
      previousAnimatedPathname.current = pathname;
      const elements = routeContent.querySelectorAll<HTMLElement>("h1,h2,h3,p,a,button,article,figure,form");
      if (!elements.length) return false;
      elements.forEach((element, index) => {
        element.style.setProperty("--route-enter-order", String(Math.min(index, 9)));
        element.classList.remove("route-enter-item");
      });
      void routeContent.offsetHeight;
      elements.forEach((element) => element.classList.add("route-enter-item"));
      return true;
    };
    const observer = new MutationObserver(() => {
      if (readyToAnimate && animateRouteContent()) observer.disconnect();
    });
    observer.observe(routeContent, { childList: true, subtree: true });

    if (shouldWaitForRouteLoader) {
      timer = window.setTimeout(() => {
        readyToAnimate = true;
        if (animateRouteContent()) observer.disconnect();
      }, 1000);
    } else {
      readyToAnimate = true;
      if (animateRouteContent()) observer.disconnect();
    }

    return () => {
      if (timer !== null) window.clearTimeout(timer);
      observer.disconnect();
      routeContent.querySelectorAll<HTMLElement>(".route-enter-item").forEach((element) => {
        element.classList.remove("route-enter-item");
        element.style.removeProperty("--route-enter-order");
      });
    };
  }, [pathname]);

  useEffect(() => {
    const preventWheelZoom = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
      }
    };
    const preventKeyboardZoom = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && ["+", "=", "-", "_", "0"].includes(event.key)) {
        event.preventDefault();
      }
    };

    document.addEventListener("wheel", preventWheelZoom, { passive: false });
    document.addEventListener("keydown", preventKeyboardZoom);

    return () => {
      document.removeEventListener("wheel", preventWheelZoom);
      document.removeEventListener("keydown", preventKeyboardZoom);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {pathname !== "/" && (
        <div className="fixed right-5 top-5 z-[80]">
          <LanguageToggle />
        </div>
      )}
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div ref={routeContentRef}>
        <Outlet />
      </div>
      <AnimatePresence initial={false}>
        {(routeLoading || locationHasChanged) && (
          <motion.div
            key={locationKey}
            role="status"
            aria-label={language === "en" ? "Loading page" : "Se încarcă pagina"}
            className="route-loading-screen fixed inset-0 z-[120] grid place-content-center justify-items-center gap-4"
            initial={{ opacity: 1, backgroundColor: ROUTE_LOADING_BACKGROUND }}
            animate={{ opacity: 1, backgroundColor: ROUTE_LOADING_BACKGROUND }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.2, ease: "easeInOut" },
              backgroundColor: { duration: 0.7, ease: "easeInOut" },
            }}
          >
            <div className="route-loading-logo-wrap">
              <span
                aria-hidden="true"
                className="route-loading-orbit"
              >
                <span />
              </span>
              <BrandLogo alt="Sigla CICLOPYC" className="route-loading-brand" imageClassName="route-loading-brand-image" />
            </div>
            {routeLoading && <p className="route-loading-caption">software solutions</p>}
          </motion.div>
        )}
      </AnimatePresence>
      <CookieConsent />
      <Toaster position="bottom-right" richColors />
    </QueryClientProvider>
  );
}
