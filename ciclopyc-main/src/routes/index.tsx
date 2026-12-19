import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "@fontsource/inter/400.css";
import {
  ArrowUpRight,
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import { siFigma, siFramer, siGoogle, siWebflow, siWhatsapp } from "simple-icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";
import { SiteFooter } from "@/components/site-footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import hotelImage from "@/assets/hotel-alvera.jpg";
import hairdressImage from "@/assets/template-beauty.jpg";
import heroImage from "@/assets/hero-bg.jpg";
import maraAvatar from "@/assets/avatar-mara.jpg";
import victorAvatar from "@/assets/avatar-victor.jpg";
import dariaAvatar from "@/assets/avatar-daria.jpg";
import { serviceModels } from "@/lib/service-models";
import { useLanguage } from "@/lib/language-context";
import { LanguageToggle } from "@/components/language-toggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CICLOPYC — Web design de înaltă performanță" },
      { name: "description", content: "Agenție de web design pentru experiențe digitale futuriste, rapide și construite pentru conversii." },
      { property: "og:title", content: "CICLOPYC — Web design de înaltă performanță" },
      { property: "og:description", content: "Design futurist, viteză sub o secundă și experiențe digitale care transformă vizitatorii în clienți." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const EMAIL = "office.andrei.seo@gmail.com";
const CONTACT_PHONE = "+40752927479";
const nav: Array<[string, string]> = [["Acasă", "home"], ["Portofoliu", "portofoliu"], ["Blog", "blog"], ["Statistici", "stats"], ["Recenzii", "reviews"], ["Modele", "shop"], ["FAQ", "faq"], ["Contact", "contact"]];
const projects = [
  { category: "FRIZERIE", title: "Frizeria Vio", copy: "Un site modern pentru frizeria Vio, cu servicii prezentate clar, programări rapide și o experiență ușor de folosit de pe telefon.", image: heroImage, number: "01", loadSeconds: 0.7, durationDays: 10, priceEuros: 590 },
  { category: "HAIR SALON", title: "Hair Dress", copy: "O prezență online elegantă pentru salon, cu servicii, portofoliu și un traseu simplu de la prima vizită la programare.", image: hairdressImage, number: "02", loadSeconds: 0.8, durationDays: 12, priceEuros: 640 },
  { category: "HOTEL & HOSPITALITY", title: "Hotel Alvera", copy: "O prezentare premium pentru hotel, cu informații esențiale, galerie și acces rapid la detaliile rezervării.", image: hotelImage, number: "03", loadSeconds: 0.9, durationDays: 18, priceEuros: 820 },
];
const testimonials = [
  { quote: "CICLOPYC a transformat complet felul în care suntem percepuți. Conversiile au crescut din prima lună.", name: "Elena Mitu", role: "Founder Nail Noir", avatar: maraAvatar },
  { quote: "Un proces clar, rapid și fără jargon. Rezultatul pare cu doi ani înaintea industriei noastre.", name: "Viorel Pavăl", role: "Owner Frizeria VIO", avatar: victorAvatar },
  { quote: "Viteza site-ului este incredibilă, iar echipa noastră îl poate administra fără dificultăți.", name: "Daria Pop", role: "Marketing Lead, NEXUS", avatar: dariaAvatar },
];
const faqs = [
  ["Cât durează livrarea unui site?", "Un proiect complet durează, în medie, între 10 și 14 zile lucrătoare. Primești un calendar clar înainte de start și actualizări la fiecare etapă."],
  ["Ce tehnologii folosiți?", "Construim cu React, Next.js sau TanStack Start și Tailwind CSS. Alegem în funcție de necesitățile fiecărui proiect și încercăm mereu să folosim cel mai potrivit stack."],
  ["Oferiți garanție după lansare?", "Da. Pachetele de mentenanță includ garanție, monitorizare, îmbunătățiri de performanță și suport prioritar."],
  ["Pot porni de la un model și să îl personalizez?", "Absolut. Modelele sunt o bază eficientă, iar culorile, conținutul, funcțiile și structura pot fi adaptate brandului tău."],
];
const toolBrands = [
  { mark: "F", name: "FIGMA", font: "figma", color: "#f24e1e", icon: siFigma },
  { mark: "</>", name: "VS CODE", font: "vscode", color: "#007acc" },
  { mark: "W", name: "WEBFLOW", font: "webflow", color: "#146ef5", icon: siWebflow },
  { mark: "G", name: "GOOGLE STUDIO", font: "google", color: "#4285f4", icon: siGoogle },
  { mark: "M", name: "MOTION", font: "motion", color: "#d94b78" },
  { mark: "Fr", name: "FRAMER", font: "framer", color: "#0055ff", icon: siFramer },
];
const heroPhrases = ["transformă vizitatorii în clienți.", "îți construiesc imaginea online.", "lucrează în locul tău."];

// Cronologia intro-ului (secunde).
const INTRO = {
  duration: 1.9,
  departure: 1,
  captionHide: 0.68,
  stage1: 2.05,
  stage2: 2.28,
  stage3: 2.52,
  stage4: 2.78,
};

/** Text care apare cuvânt cu cuvânt, urcând dintr-o mască. */
function RevealWords({ text, show, delay = 0 }: { text: string; show: boolean; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden py-[.14em] -my-[.14em] align-bottom">
            <motion.span
              className="inline-block"
              initial={false}
              animate={show ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
              transition={{ duration: 0.7, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}

function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }

function Counter({ value, suffix = "", label, compact = false, dialog = false, decimals = 0 }: { value: number; suffix?: string; label: string; compact?: boolean; dialog?: boolean; decimals?: number }) {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const frameRef = useRef<number | null>(null);
  const format = (current: number) => `${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`;

  const replay = useCallback(() => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    setDisplayValue(0);
    const startedAt = performance.now();
    const update = (now: number) => {
      const progress = Math.min((now - startedAt) / 1800, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * easedProgress);
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(update);
      } else {
        frameRef.current = null;
        setDisplayValue(value);
      }
    };
    frameRef.current = window.requestAnimationFrame(update);
  }, [value]);

  useEffect(() => () => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={language === "en" ? `${label}: ${format(value)}. Replay the count.` : `${label}: ${format(value)}. Reia numărătoarea.`}
      onClick={replay}
      onViewportEnter={replay}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); replay(); } }}
      initial={{ opacity: 0, y: 30, scale: .9, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      whileHover={compact ? { y: -3, scale: 1.035, transition: { type: "spring", stiffness: 360, damping: 24 } } : { y: -6, scale: 1.035 }}
      whileTap={compact ? { y: 3, scale: .94, transition: { type: "spring", stiffness: 520, damping: 24 } } : { y: 7, scale: .88, rotateX: -8, transition: { type: "spring", stiffness: 520, damping: 16 } }}
      viewport={{ once: false, amount: .45, margin: "-30px" }}
      transition={{ duration: .85, ease: "easeOut" }}
      style={{ transformPerspective: 900 }}
      className={dialog ? "tactile-card stat-card project-metric rounded-xl border border-border bg-card p-4 text-center" : compact ? "hero-proof text-center" : "tactile-card stat-card bg-background p-7 text-center md:p-10"}
    >
      <p className={`stat-value font-display font-black ${dialog ? "text-xl" : compact ? "text-xl md:text-2xl" : "text-4xl md:text-6xl"}`}>{format(displayValue)}</p>
      <p className={dialog || compact ? "mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-muted-foreground" : "mt-3 text-xs uppercase text-muted-foreground"}>{label}</p>
    </motion.div>
  );
}

function MenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const { language } = useLanguage();
  return <Button onClick={onToggle} aria-expanded={open} aria-label={language === "en" ? (open ? "Close menu" : "Open menu") : (open ? "Închide meniul" : "Deschide meniul")} className="menu-trigger h-12 rounded-xl border border-border bg-card px-4 font-display font-bold text-foreground hover:bg-accent">
    <span className="menu-trigger-icon grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">{open ? <X /> : <Menu />}</span>
    <span className="hidden sm:inline">{language === "en" ? (open ? "CLOSE" : "MENU") : (open ? "ÎNCHIDE" : "MENIU")}</span>
  </Button>;
}

function Index() {
  const { language } = useLanguage();
  const english = language === "en";
  const navigate = useNavigate();
  const introLogoRef = useRef<HTMLDivElement>(null);
  const navbarLogoRef = useRef<HTMLAnchorElement>(null);
  const [introVisible, setIntroVisible] = useState(true);
  const [introCaptionVisible, setIntroCaptionVisible] = useState(true);
  const [revealStage, setRevealStage] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [logoTravel, setLogoTravel] = useState<{ x: number; y: number; scale: number } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [project, setProject] = useState<(typeof projects)[number] | null>(null);
  const [heroPhraseIndex, setHeroPhraseIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const navigationItems: Array<[string, string]> = english
    ? [["Home", "home"], ["Portfolio", "portofoliu"], ["Blog", "blog"], ["Stats", "stats"], ["Reviews", "reviews"], ["Services", "shop"], ["FAQ", "faq"], ["Contact", "contact"]]
    : nav;
  const heroPhrases = english
    ? ["turn visitors into customers.", "build your online presence.", "work for you."]
    : ["transformă vizitatorii în clienți.", "îți construiesc imaginea online.", "lucrează în locul tău."];
  const projectTranslations = english
    ? [
      { category: "BARBERSHOP", title: "Frizeria Vio", copy: "A modern barbershop website with clearly presented services, quick booking and a smooth mobile experience." },
      { category: "HAIR SALON", title: "Hair Dress", copy: "An elegant online presence for the salon, with services, a portfolio and a simple path from first visit to booking." },
      { category: "HOTEL & HOSPITALITY", title: "Hotel Alvera", copy: "A premium hotel website with essential information, a photo gallery and quick access to booking details." },
    ]
    : projects;
  const projectsContent = projects.map((item, index) => ({
    ...item,
    ...projectTranslations[index],
  }));
  const testimonialsContent = english
    ? testimonials.map((item, index) => ({
      ...item,
      quote: [
        "CICLOPYC completely transformed how people see us. Conversions increased in the very first month.",
        "A clear, fast process with no jargon. The result feels two years ahead of our industry.",
        "The website is incredibly fast, and our team can manage it with ease.",
      ][index],
      role: ["Founder, Nail Noir", "Owner, Frizeria VIO", "Marketing Lead, NEXUS"][index],
    }))
    : testimonials;
  const faqsContent = english
    ? [
      ["How long does it take to build a website?", "A complete project usually takes 10–14 business days. You get a clear timeline before we start and updates at every stage."],
      ["What technologies do you use?", "We build with React, Next.js or TanStack Start and Tailwind CSS, choosing the right stack for each project."],
      ["Do you provide support after launch?", "Yes. Our maintenance plans include monitoring, performance improvements and priority support."],
      ["Can I start with a template and customise it?", "Absolutely. Colours, content, features and structure can all be tailored to your brand."],
    ]
    : faqs;
  useEffect(() => {
    document.title = english
      ? "CICLOPYC — High-performance web design"
      : "CICLOPYC — Web design de înaltă performanță";
  }, [english]);

  const phrasesActive = revealStage >= 3;
  useEffect(() => {
    if (!phrasesActive) return;
    const phraseTimer = window.setInterval(() => {
      setHeroPhraseIndex((index) => (index + 1) % heroPhrases.length);
    }, 2800);
    return () => window.clearInterval(phraseTimer);
  }, [phrasesActive, heroPhrases.length]);
  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setContactOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [contactOpen]);

  useEffect(() => {
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const prevGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const at = (seconds: number, fn: () => void) => window.setTimeout(fn, seconds * 1000);
    const timers = [
      at(INTRO.departure, () => {
        const source = introLogoRef.current;
        const target = navbarLogoRef.current?.querySelector(".brand-logo");
        if (!source || !(target instanceof HTMLElement)) {
          console.error("Could not measure the intro and navbar logos for their transition.");
          return;
        }

        const sourceRect = source.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        if (!sourceRect.width || !targetRect.width) {
          console.error("The intro and navbar logos must have non-zero dimensions for their transition.");
          return;
        }

        setLogoTravel({
          x: targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2,
          y: targetRect.top + targetRect.height / 2 - sourceRect.top - sourceRect.height / 2,
          scale: targetRect.width / sourceRect.width,
        });
      }),
      at(INTRO.stage1, () => setRevealStage(1)),
      at(INTRO.stage2, () => setRevealStage(2)),
      at(INTRO.stage3, () => setRevealStage(3)),
      at(INTRO.stage4, () => setRevealStage(4)),
      at(INTRO.captionHide, () => setIntroCaptionVisible(false)),
      at(INTRO.duration, () => {
        setIntroVisible(false);
        setIntroDone(true);
        root.style.overflow = prevOverflow;
        root.style.scrollbarGutter = prevGutter;
      }),
    ];

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      root.style.overflow = prevOverflow;
      root.style.scrollbarGutter = prevGutter;
    };
  }, []);

  const submitAudit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot anti-spam
    const name = String(data.get("name") ?? "").slice(0, 100);
    const phone = String(data.get("phone") ?? "").slice(0, 30);
    const url = String(data.get("url") ?? "").slice(0, 255);
    const budget = String(data.get("budget") ?? "");

    setSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env['VITE_WEB3FORMS_KEY'],
          subject: `${english ? "Free Website Audit" : "Audit Web Gratuit"} — ${name}`,
          from_name: "CICLOPYC · Audit",
          name,
          phone,
          [english ? "Current website" : "Site actual"]: url.trim() || (english ? "No website yet" : "Nu are site"),
          Buget: budget,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      toast.success(english ? "Your request has been sent!" : "Cererea a fost trimisă!", { description: english ? "We'll be in touch within 24 hours." : "Te vom contacta în maxim 24 de ore." });
    } catch {
      toast.error(english ? "Couldn't send your request." : "Nu s-a putut trimite.", { description: english ? `Please try again or email us at ${EMAIL}.` : `Încearcă din nou sau scrie-ne direct la ${EMAIL}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <AnimatePresence initial={false}>
        {introVisible && <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="site-intro-screen fixed inset-0 z-[100] grid place-items-center"
          aria-hidden="true"
        >
          <motion.div
            className="site-intro-lockup flex flex-col items-center"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
          >
            <motion.div
              ref={introLogoRef}
              className="site-intro-logo-orbit relative grid place-items-center"
              animate={logoTravel ?? { x: 0, y: 0, scale: 1 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                aria-hidden="true"
                className="site-intro-spinner"
              >
                <span />
              </span>
              <BrandLogo className="site-intro-logo" imageClassName="site-intro-image" />
            </motion.div>
            <motion.p
              className="site-intro-caption"
              initial={{ opacity: 0, y: 7 }}
              animate={introCaptionVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 7 }}
              transition={introCaptionVisible ? { duration: 0.3, delay: 0.15, ease: "easeOut" } : { duration: 0.12, ease: "easeOut" }}
            >
              software solutions
            </motion.p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    <main id="home" className="min-h-screen overflow-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="home-navbar fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-5">
        <div className="home-navbar-inner relative mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-3 sm:px-5 md:h-[5rem]">
          <Link
            ref={navbarLogoRef}
            to="/"
            aria-label={english ? "CICLOPYC, home page" : "CICLOPYC, pagina principal"}
            aria-hidden={!introDone}
            tabIndex={introDone ? undefined : -1}
            style={{ opacity: introDone ? 1 : 0 }}
            className="home-navbar-logo"
          >
            <BrandLogo className="home-navbar-brand" imageClassName="home-navbar-image" />
          </Link>
          <motion.div
            initial={false}
            animate={revealStage >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: .7, ease: "easeOut" }}
            style={{ pointerEvents: revealStage >= 1 ? "auto" : "none" }}
            className="home-navbar-controls"
          >
            <nav aria-label={english ? "Main navigation" : "Navigație principală"} className="home-navbar-links hidden items-center md:flex">
            {(english ? ["Home", "Portfolio", "Blog", "Services", "Contact"] : ["Acasă", "Portofoliu", "Blog", "Modele", "Contact"]).map((label) => {
              const id = label === "Acasă" || label === "Home" ? "home" : label === "Portofoliu" || label === "Portfolio" ? "portofoliu" : label === "Blog" ? "blog" : label === "Modele" || label === "Services" ? "shop" : "footer";
                return <motion.button key={label} whileHover={{ y: -2 }} whileTap={{ y: 4, scale: .9 }} onClick={() => { if (id === "portofoliu") navigate({ to: "/portofoliu" }); else if (id === "blog") navigate({ to: "/blog" }); else scrollTo(id); }} className="home-navbar-link">{label}</motion.button>;
              })}
            <motion.button whileHover={{ y: -2 }} whileTap={{ y: 4, scale: .9 }} onClick={() => scrollTo("contact")} className="home-navbar-cta">{english ? "Let's talk" : "Hai să vorbim"}</motion.button>
            </nav>
            <div className="md:hidden">
              <MenuButton open={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
            </div>
            <LanguageToggle />
          </motion.div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.div className="fixed inset-0 z-50 bg-background/90 p-4 md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)}>
          <motion.nav aria-label={english ? "Main navigation" : "Navigație principală"} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} onClick={(event) => event.stopPropagation()} className="menu-panel mx-auto mt-20 max-w-3xl overflow-hidden rounded-2xl border border-border bg-nav p-6 md:p-10">
            <div className="mb-8 flex items-center gap-3 border-b border-border pb-6"><span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-primary/10 font-black text-primary">C</span><p className="font-display text-xl font-bold">CICLO<span className="text-primary">PYC</span></p></div>
            <div className="grid gap-2 sm:grid-cols-2">{navigationItems.map(([label, id], index) => <Button key={id} variant="ghost" className="h-auto justify-between rounded-2xl border border-transparent px-5 py-4 text-left font-display text-lg hover:border-border hover:bg-accent" onClick={() => { setMenuOpen(false); if (id === "portofoliu") navigate({ to: "/portofoliu" }); else if (id === "blog") navigate({ to: "/blog" }); else scrollTo(id); }}><span><small className="mr-3 text-[10px] text-primary">0{index + 1}</small>{label}</span><ArrowUpRight /></Button>)}</div>
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground"><span>{english ? "BUCHAREST / RO" : "BUCUREȘTI / RO"}</span><span>{english ? "3 SPOTS LEFT" : "LOCURI ACEASTA: 3"}</span></div>
          </motion.nav>
        </motion.div>}
      </AnimatePresence>

      <section className="home-hero-section relative min-h-screen overflow-hidden">
        <video
          src="/videos/hero.mp4"
          poster={serviceModels[0].image}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="hero-video absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-video-overlay absolute inset-0 z-[1]" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 pb-6 pt-8 md:px-8 md:pb-8 md:pt-10 lg:pt-12">
          <div className="h-[5.25rem] md:h-24" aria-hidden="true" />
          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-8 pb-10 text-center">
            <div className="max-w-3xl">
              <h1 className="hero-headline mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] text-white md:text-6xl"><span className="block"><RevealWords text={english ? "High-performance websites that" : "Site-uri web de înaltă performanță care"} show={revealStage >= 1} /></span><span className="relative mt-2 block min-h-[2.3em] text-signal">{revealStage >= 2 && <AnimatePresence mode="wait"><motion.span key={heroPhrases[heroPhraseIndex]} initial={{ opacity: 0, y: 22, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.6, ease: "easeInOut" } }} className="block">{heroPhrases[heroPhraseIndex]}</motion.span></AnimatePresence>}</span></h1>

              <motion.div
                initial={false}
                animate={
                  revealStage >= 3
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 24, scale: 0.96 }
                }
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="mx-auto mt-8 flex w-full max-w-md flex-col justify-center gap-3 sm:flex-row"
              >
                <Button
                  onClick={() => navigate({ to: "/modele/$slug", params: { slug: "website" } })}
                  className="hero-action hero-action-services h-14 rounded-lg bg-primary px-7 text-base font-bold text-primary-foreground shadow-sm hover:bg-primary/90"
                >
                  {english ? "Explore services" : "Ce construim"} <ArrowUpRight />
                </Button>
                <Button
                  onClick={() => navigate({ to: "/", hash: "contact" })}
                  className="hero-action h-14 rounded-lg border border-border bg-card px-7 text-base font-bold text-foreground hover:bg-accent"
                >
                  {english ? "Let's talk" : "Cere ofertă"} <ChevronRight />
                </Button>
              </motion.div>
              <motion.div initial={false} animate={revealStage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.85, ease: "easeOut" }} className="mx-auto mt-8 grid w-full max-w-sm grid-cols-2 gap-3">
                <Counter key={`s-${revealStage >= 4}`} value={24} suffix="/7" label={english ? "Support" : "Suport"} compact />
                <Counter key={`z-${revealStage >= 4}`} value={14} suffix={english ? " days" : " zile"} label={english ? "Ready to launch" : "Gata de lansare"} compact />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section-shell">
        <div className="selected-projects-heading">
          <SectionHead eyebrow={english ? "01 / SELECTED WORK" : "01 / PROIECTE SELECTATE"} title={english ? "Made to move business forward." : "Proiecte construite să facă diferența."} copy={english ? "Distinctive digital experiences, shaped around the people and businesses they serve." : "Experiențe digitale distincte, gândite în jurul oamenilor și afacerilor pentru care sunt create."} />
          <div className="selected-projects-pills" aria-label={english ? "Featured industries" : "Domenii selectate"}>
            {(english ? ["BARBERSHOP", "HAIR & BEAUTY", "HOSPITALITY"] : ["FRIZERIE", "HAIR & BEAUTY", "OSPITALITATE"]).map((label, index) => <span className="selected-project-pill" key={label}><i>0{index + 1}</i>{label}</span>)}
          </div>
        </div>
        <div className="selected-projects-grid">
          {projectsContent.map((item, index) => (
            <motion.article
              key={item.title}
              role="button"
              tabIndex={0}
              aria-label={english ? `Explore project ${item.title}` : `Descoperă proiectul ${item.title}`}
              onClick={() => setProject(item)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setProject(item);
                }
              }}
              initial={{ opacity: 0, y: 54, scale: .94, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              whileHover={{
                y: -10,
                scale: 1.02,
                rotateZ: index === 1 ? 0 : index === 0 ? -.25 : .25,
              }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * .13, duration: .8, ease: "easeOut" }}
              style={{ transformPerspective: 1000 }}
              className="selected-project-card"
            >
              <div className="selected-project-visual">
                <img src={item.image} alt={`${english ? "Preview" : "Previzualizare"} ${item.title}`} loading="lazy" />
                <span className="selected-project-index">{item.number} / 03</span>
                <span className="selected-project-category">{item.category}</span>
                <div className="selected-project-visual-caption">
                  <span>{english ? "DIGITAL EXPERIENCE" : "EXPERIENȚĂ DIGITALĂ"}</span>
                  <strong>{item.title}</strong>
                </div>
              </div>
              <div className="selected-project-content">
                <p>{item.copy}</p>
                <span className="selected-project-action">
                  <span>{english ? "Explore project" : "Descoperă proiectul"}</span>
                  <span className="selected-project-action-icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 flex justify-center"><Link to="/portofoliu"><Button className="h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground shadow-sm hover:bg-primary/90">{english ? "Explore the full portfolio" : "Vezi portofoliul complet"} <ArrowUpRight /></Button></Link></div>
      </section>

      <section id="stats" className="section-dark border-y border-border bg-surface py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border px-0 md:grid-cols-4">
            {(english ? [[100, "%", "Live projects"], [2, "+", "Years of experience"], [1, "s", "Load time"], [24, "/7", "Monitoring"]] : [[100, "%", "Proiecte live"], [2, "+", "Ani de experiență"], [1, "s", "Timp de încărcare"], [24, "/7", "Monitorizare"]]).map(([value, suffix, label]) => <Counter key={String(label)} value={Number(value)} suffix={String(suffix)} label={String(label)} />)}

        </div>
        <div className="marquee mt-14 overflow-hidden py-7" aria-label={english ? "Tools used in projects" : "Instrumente folosite în proiecte"}><motion.div className="flex w-max items-center gap-12 md:gap-20" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 36, ease: "linear", repeat: Infinity }}>{[...Array(2)].flatMap((_, copy) => toolBrands.map(({ mark, name, font, color, icon }) => <motion.span key={`${copy}-${name}`} whileHover={{ y: -7, scale: 1.08, rotate: -1 }} transition={{ type: "spring", stiffness: 240, damping: 16 }} className={`marquee-brand marquee-brand-${font}`}><i className="marquee-mark" style={{ color }} aria-hidden="true">{icon ? <svg viewBox="0 0 24 24" role="img" aria-label={`${name} logo`}><path d={icon.path} /></svg> : mark}</i>{name}</motion.span>))}</motion.div></div>
      </section>

      <section id="reviews" className="section-shell">
        <SectionHead eyebrow="02 / FEEDBACK" title="Reviews" copy={english ? "Numbers speak louder. Here's what the people we've helped have to say." : "Numbers speak louder. Părerile celor pe care am avut plăcerea să-i ajutăm."} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonialsContent.map(({ quote, name, role, avatar }, index) => <motion.article key={name} tabIndex={0} initial={{ opacity: 0, y: 48, scale: .94, rotateY: index % 2 ? 7 : -7 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }} whileHover={{ y: -10, scale: 1.025 }} whileTap={{ y: 6, scale: .94 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: index * .16, duration: .85, ease: "easeOut" }} style={{ transformPerspective: 900 }} className="tactile-card rounded-2xl border border-border bg-card p-6"><div className="mb-6 flex gap-1 text-signal">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3 fill-current" />)}</div><p className="text-lg leading-7">“{quote}”</p><div className="mt-8 flex items-center gap-3 border-t border-border pt-5"><img src={avatar} alt={`${english ? "Portrait" : "Portret"} ${name}`} loading="lazy" className="size-10 rounded-full object-cover" /><div><p className="text-sm font-semibold">{name}</p><p className="text-xs text-muted-foreground">{role}</p></div></div></motion.article>)}
        </div>
      </section>

      <section id="shop" className="section-dark service-list-section border-y border-border bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHead eyebrow={english ? "03 / WHAT WE DO" : "03 / CE FACEM"} title={english ? "Digital services" : "Servicii software"} copy={english ? "Choose the service that makes your next step easier." : "Alege serviciul care face următorul pas mai ușor."} />
          <div className="home-service-grid mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {serviceModels.map((item, index) => (
              <Link key={item.slug} to="/modele/$slug" params={{ slug: item.slug }} className="home-service-link group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
                <motion.article initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: index * 0.1, duration: 0.65 }} className="home-service-card">
                  <div className={`home-service-image home-service-image-${item.slug}`}>
                    <img src={item.image} alt={item[english ? "en" : "ro"].imageAlt} loading="lazy" />
                    <span className="home-service-type">{item[english ? "en" : "ro"].category}</span>
                    <span className="home-service-number">0{index + 1}</span>
                  </div>
                  <div className="home-service-copy">
                    <h3 className="home-service-title">{item[english ? "en" : "ro"].name}</h3>
                    <p className="home-service-pitch">{item[english ? "en" : "ro"].summary}</p>
                    <span className="home-service-action">
                      {english ? "Explore the service" : "Descoperă serviciul"}
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell">
        <div className="audit-shell relative overflow-hidden rounded-3xl border border-primary/50 bg-card p-6 md:p-12 lg:p-16">
          <div className="relative z-10 grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center"><div><p className="eyebrow">{english ? "04 / LET'S TALK" : "04 / DISCUTĂ CU NOI"}</p><h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">{english ? "Request a free website audit." : <>Solicită un Audit Web <span className="text-primary">Gratuit.</span></>}</h2><p className="mt-5 max-w-md leading-7 text-muted-foreground">{english ? "We'll show you where your website is losing speed, clarity and conversions. No pressure, no sales pitch." : "Îți arătăm unde pierzi viteză, claritate și conversii. Fără obligații, fără discurs de vânzare."}</p>
            <div className="mt-8 space-y-4">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-primary"><span className="grid size-10 place-items-center rounded-xl border border-border bg-background"><Mail className="size-4 text-primary" /></span>{EMAIL}</a>
            </div>
          </div>
            <form onSubmit={submitAudit} className="grid gap-4 rounded-2xl border border-border bg-background/70 p-5 backdrop-blur-xl sm:grid-cols-2">
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <label className="field-label">{english ? "Name" : "Nume"}<input required name="name" maxLength={100} placeholder={english ? "Your name" : "Numele tău"} className="field" /></label>
              <label className="field-label">{english ? "Phone number" : "Număr de telefon"}<input required name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+40 7xx xxx xxx" className="field" /></label>
              <label className="field-label sm:col-span-2">{english ? "Current website URL" : "URL site actual"} <span className="text-[10px] font-medium normal-case text-muted-foreground">({english ? "optional" : "opțional"})</span><input name="url" type="url" maxLength={255} placeholder={english ? "https:// — if you already have a website" : "https:// — dacă ai deja un site"} className="field" /></label>
              <label className="field-label sm:col-span-2">{english ? "Estimated budget" : "Buget estimat"}<select required name="budget" defaultValue="" className="field"><option value="" disabled>{english ? "Choose a range" : "Alege un interval"}</option><option>300€ — 500€</option><option>500€ — 700€</option><option>700€ — 1.000€</option><option>{english ? "Over 1,000€" : "Peste 1.000€"}</option></select></label>
              <Button type="submit" disabled={sending} className="mt-2 h-12 rounded-xl bg-primary font-bold text-primary-foreground shadow-sm hover:bg-primary/90 disabled:opacity-60 sm:col-span-2">{sending ? (english ? "Sending..." : "Se trimite...") : <>{english ? "Request an audit" : "Cere audit"} <ArrowUpRight /></>}</Button>
            </form>
          </div>
        </div>
      </section>

      <section id="faq" className="section-dark border-t border-border py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[.7fr_1.3fr]"><SectionHead eyebrow="05 / FAQ" title={english ? "Questions. Clear answers." : "Întrebări. Răspunsuri clare."} copy={english ? "Everything you need to know before we get started." : "Tot ce ai nevoie să știi înainte să începem."} /><Accordion type="single" collapsible className="border-t border-border">{faqsContent.map(([question, answer], index) => <AccordionItem value={`item-${index}`} key={question} className="border-border"><AccordionTrigger className="py-6 text-left font-display text-base font-semibold hover:no-underline">{question}</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

      <div id="footer"><SiteFooter /></div>

      <Dialog open={Boolean(project)} onOpenChange={(open) => !open && setProject(null)}><DialogContent className="max-w-xl rounded-2xl border-border bg-card"><DialogHeader><p className="text-[10px] font-bold text-primary">{project?.category}</p><DialogTitle className="font-display text-3xl">{project?.title}</DialogTitle><DialogDescription className="pt-3 leading-6">{project?.copy}</DialogDescription></DialogHeader><div className="project-detail rounded-xl border border-border bg-background p-5"><p className="text-sm font-semibold">{english ? "Project details" : "Detalii proiect"}</p><div className="mt-4 grid grid-cols-3 gap-2 text-center"><Counter value={project?.loadSeconds ?? 0} suffix="s" decimals={1} label={english ? "Load time" : "Încărcare"} dialog /><Counter value={project?.durationDays ?? 0} suffix={english ? " days" : " zile"} label={english ? "Completed in" : "Finalizat în"} dialog /><Counter value={project?.priceEuros ?? 0} suffix="€" label={english ? "Price" : "Preț"} dialog /></div></div></DialogContent></Dialog>
            {contactOpen && <div className="fixed inset-0 z-30" onClick={() => setContactOpen(false)} aria-hidden="true" />}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
        <AnimatePresence>
          {contactOpen && <motion.div initial={{ opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: .96 }} style={{ transformOrigin: "bottom right" }} className="grid min-w-52 gap-1 rounded-2xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-xl">
            <a href={`tel:${CONTACT_PHONE}`} onClick={() => setContactOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors hover:bg-accent"><Phone className="size-4" />{english ? "Call us" : "Sună-ne"}</a>
            <a href={`https://wa.me/${CONTACT_PHONE.replace("+", "")}`} target="_blank" rel="noopener noreferrer" onClick={() => setContactOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors hover:bg-accent"><svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d={siWhatsapp.path} /></svg>WhatsApp</a>
            <a href={`mailto:${EMAIL}`} onClick={() => setContactOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors hover:bg-accent"><Mail className="size-4" />Email</a>
          </motion.div>}
        </AnimatePresence>
        <div className="relative">
          
          
          <motion.div
            animate={introDone && !contactOpen ? { rotate: [0, 0, -7, 7, -5, 5, 0, 0] } : { rotate: 0 }}
            transition={{ duration: 4.8, times: [0, 0.6, 0.66, 0.72, 0.78, 0.84, 0.9, 1], ease: "easeInOut", repeat: Infinity }}
          >
            <Button onClick={() => setContactOpen((open) => !open)} aria-expanded={contactOpen} aria-label={english ? (contactOpen ? "Close contact options" : "Open contact options") : (contactOpen ? "Închide opțiunile de contact" : "Deschide opțiunile de contact")} className="contact-fab-button relative h-14 rounded-full px-5 font-bold"><span>{english ? (contactOpen ? "Close" : "Message") : (contactOpen ? "Închide" : "Mesaj")}</span>{contactOpen ? <X /> : <MessageCircle />}</Button>
          </motion.div>
        </div>
      </div>
    </main>
    </>
  );
}

function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">{title}</h2><p className="mt-5 max-w-xl leading-7 text-muted-foreground">{copy}</p></motion.div>;
}

