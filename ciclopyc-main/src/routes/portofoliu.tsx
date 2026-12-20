import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronDown, Globe, X } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { LetterReveal } from "@/components/letter-reveal";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { SiteFooter } from "@/components/site-footer";
import edenImage from "@/assets/eden-restaurant.jpg";
import noirImage from "@/assets/noir-salon.jpg";
import commerceImage from "@/assets/portfolio-commerce.jpg";
import hotelAlveraImage from "@/assets/hotel-alvera.jpg";
import ironhomegymImage from "@/assets/iron-homegym.jpg";
import ecogarageImage from "@/assets/eco-garage.jpg";
import hairdressImage from "@/assets/template-beauty.jpg";
import { useLanguage } from "@/lib/language-context";

type PortfolioProject = {
  name: string;
  category: string;
  url: string;
  copy: string;
  image: string;
  number: string;
  isLive: boolean;
  stats: Array<[string, string]>;
};

export const Route = createFileRoute("/portofoliu")({
  head: () => ({
    meta: [
      { title: "Portofoliu — CICLOPYC" },
      { name: "description", content: "Proiecte web livrate de CICLOPYC: restaurante, saloane de beauty și magazine online — cu linkuri către site-urile live." },
      { property: "og:title", content: "Portofoliu — CICLOPYC" },
      { property: "og:description", content: "Proiecte web reale, livrate de CICLOPYC. Vezi site-urile live." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/portofoliu" }],
  }),
  component: Portofoliu,
});

// Copiază un obiect și actualizează câmpurile pentru fiecare proiect nou.
const projectOfMonth: PortfolioProject = {
  name: "EcoGarage",
  category: "AUTO SHOP",
  url: "https://ecogarage.vercel.app/",
  copy: "Magazinul auto online ideal pentru vânzarea de piese și accesorii auto, care ghidează clientul de la produsul potrivit nevoilor sale direct la pagina de checkout.",
  image: ecogarageImage,
  number: "07",
  isLive: true,
  stats: [["LIVE", "Status"], ["1.0s", "Încărcare"], ["99", "Scor Lighthouse"]],
};

const ecogarageGrowthData = [
  { month: 1, orders: 24, visits: 780 },
  { month: 2, orders: 38, visits: 1180 },
  { month: 3, orders: 55, visits: 1710 },
  { month: 4, orders: 76, visits: 2450 },
  { month: 5, orders: 104, visits: 3340 },
  { month: 6, orders: 132, visits: 4230 },
  { month: 7, orders: 165, visits: 5180 },
  { month: 8, orders: 184, visits: 6120 },
  { month: 9, orders: 212, visits: 7120 },
  { month: 10, orders: 248, visits: 8200 },
  { month: 11, orders: 281, visits: 9300 },
  { month: 12, orders: 320, visits: 10500 },
];

const liveProjects: PortfolioProject[] = [
  {
    name: "Eden Garden",
    category: "RESTAURANT",
    url: "https://suceava-charm.vercel.app/",
    copy: "Un site bun pentru un restaurant bun. Atmosferă caldă, meniu imersiv și rezervări în câteva secunde.",
    image: edenImage,
    number: "01",
    isLive: true,
    stats: [["LIVE", "Status"], ["0.8s", "Încărcare"], ["100", "Scor Lighthouse"]],
  },
  {
    name: "Noir Nail Salon",
    category: "SALON & BEAUTY",
    url: "https://noirenail.vercel.app/",
    copy: "O prezență digitală elegantă, cu programări online fluide și o galerie care vinde înainte ca clientul să intre pe ușă.",
    image: noirImage,
    number: "02",
    isLive: true,
    stats: [["LIVE", "Status"], ["1.2s", "Încărcare"], ["98", "Scor Lighthouse"]],
  },
  {
    name: "Hotel Alvera",
    category: "HOTEL & HOSPITALITY",
    url: "https://alvera-hotel.vercel.app/",
    copy: "O platformă premium pentru un hotel contemporan, cu prezentare clară, atmosferă elegantă și acces rapid către informațiile esențiale.",
    image: hotelAlveraImage,
    number: "03",
    isLive: true,
    stats: [["LIVE", "Status"], ["0.9s", "Încărcare"], ["98", "Scor Lighthouse"]],
  },
  {
    name: "Iron Home",
    category: "Gym & Fitness",
    url: "https://ironhomegym.vercel.app/",
    copy: "Un magazin online modern pentru echipamente de fitness, construit pentru vânzări rapide și promovarea produselor, cu un design original mulat pe brand Iron Home.",
    image: ironhomegymImage,
    number: "04",
    isLive: true,
    stats: [["LIVE", "Status"], ["0.7s", "Încărcare"], ["97", "Scor Lighthouse"]],
  },
  {
    name: "Hairdress Salon",
    category: "HAIR SALON",
    url: "https://hairdress.vercel.app",
    copy: "Un salon de coafură cu o prezență online elegantă, pregătită să prezinte serviciile și să transforme vizitatorii în programări.",
    image: hairdressImage,
    number: "05",
    isLive: false,
    stats: [["ÎN CURÂND", "Status"], ["—", "Încărcare"], ["—", "Scor Lighthouse"]],
  },
  {
    name: "Frizeria Vio",
    category: "FRIZERIE",
    url: "https://frizeriavio.vercel.app",
    copy: "Un site pentru frizeria Vio, conceput să prezinte serviciile și să facă mai ușor primul pas către o programare.",
    image: noirImage,
    number: "06",
    isLive: false,
    stats: [["ÎN CURÂND", "Status"], ["—", "Încărcare"], ["—", "Scor Lighthouse"]],
  },
  projectOfMonth,
];

function Portofoliu() {
  const { language } = useLanguage();
  const english = language === "en";
  const introTitle = english
    ? "Digital experiences that move business forward."
    : "Experiențe digitale care duc afacerile mai departe.";
  const introAccent = english ? "move business forward." : "mai departe.";
  const introDescription = english
    ? "From the first click to the next conversion: explore the websites, online stores and digital systems in our portfolio."
    : "De la primul click la următoarea conversie: explorează site-urile, magazinele online și sistemele digitale din portofoliul nostru.";
  const introCapabilities = english
    ? ["WEB DESIGN", "E-COMMERCE", "DIGITAL TOOLS"]
    : ["WEB DESIGN", "MAGAZINE ONLINE", "SISTEME DIGITALE"];
  const projectCount = String(liveProjects.length).padStart(2, "0");
  const liveProjectCount = String(liveProjects.filter((project) => project.isLive).length).padStart(2, "0");
  const ecogarageGrowthConfig = {
    orders: { label: english ? "Orders / month" : "Comenzi / lună", color: "var(--signal)" },
    visits: { label: english ? "Website visits" : "Vizite pe site", color: "var(--chart-2)" },
  } satisfies ChartConfig;
  const localizedProjects = english
    ? liveProjects.map((project, index) => ({
      ...project,
      category: ["RESTAURANT", "SALON & BEAUTY", "HOTEL & HOSPITALITY", "GYM & FITNESS", "HAIR SALON", "BARBERSHOP", "AUTO SHOP"][index],
      copy: [
        "A website for a great restaurant: warm atmosphere, immersive menu and quick reservations.",
        "An elegant digital presence with smooth online booking and a gallery that sells before customers walk in.",
        "A premium platform for a contemporary hotel, with a clear presentation and quick access to essential information.",
        "A modern online store for fitness equipment, built for quick sales and product promotion with a brand-led design.",
        "An elegant online presence for a hair salon, ready to showcase services and turn visitors into bookings.",
        "A website for Frizeria Vio, designed to present services and make booking easy.",
        "An online auto shop that guides customers from the right part or accessory to checkout.",
      ][index],
      stats: project.stats.map(([value], statIndex) => [
        value === "ÎN CURÂND" ? "COMING SOON" : value,
        ["Status", "Load time", "Lighthouse score"][statIndex],
      ] as [string, string]),
    }))
    : liveProjects;
  const [folderOpen, setFolderOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"gallery" | "detail">("gallery");
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasAutoOpenedFolder = useRef(false);

  useEffect(() => {
    if (!carouselApi) return;

    const updateActiveIndex = () => setActiveIndex(carouselApi.selectedScrollSnap());
    updateActiveIndex();
    carouselApi.on("select", updateActiveIndex);
    carouselApi.on("reInit", updateActiveIndex);

    return () => {
      carouselApi.off("select", updateActiveIndex);
      carouselApi.off("reInit", updateActiveIndex);
    };
  }, [carouselApi]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      hasAutoOpenedFolder.current = true;
      setFolderOpen(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const syncFolderWithScroll = () => {
      const currentScrollY = window.scrollY;
      const folderSection = document.getElementById("portfolio-gallery-section");
      const folderBounds = folderSection?.getBoundingClientRect();
      const openGallery = document.getElementById("portfolio-carousel");
      const isFolderVisible = Boolean(
        folderBounds &&
        folderBounds.bottom > 0 &&
        folderBounds.top < window.innerHeight
      );

      if (folderOpen && currentScrollY > previousScrollY &&
        openGallery && openGallery.getBoundingClientRect().bottom <= 0) {
        setViewMode("gallery");
        setFolderOpen(false);
      } else if (!folderOpen && isFolderVisible) {
        setFolderOpen(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", syncFolderWithScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncFolderWithScroll);
  }, [folderOpen]);

  useEffect(() => {
    if (folderOpen || !hasAutoOpenedFolder.current) return;

    const folderSection = document.getElementById("portfolio-gallery-section");
    if (!folderSection) return;

    const bounds = folderSection.getBoundingClientRect();
    let wasIntersecting = bounds.bottom > 0 && bounds.top < window.innerHeight;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !wasIntersecting) setFolderOpen(true);
        wasIntersecting = entry.isIntersecting;
      }
    });
    observer.observe(folderSection);

    return () => observer.disconnect();
  }, [folderOpen]);

  const openProjectDetails = (index: number) => {
    carouselApi?.scrollTo(index);
    setActiveIndex(index);
    setViewMode("detail");
  };

  useEffect(() => {
    document.title = english ? "Portfolio — CICLOPYC" : "Portofoliu — CICLOPYC";
  }, [english]);

  return (
    <>
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <section className="portfolio-library-section section-shell pt-32">
        <Link to="/">
          <Button variant="ghost" className="mb-8 -ml-3 rounded-xl text-xs text-muted-foreground"><ArrowLeft /> {english ? "Back home" : "Înapoi acasă"}</Button>
        </Link>
        <div className="portfolio-intro-grid">
          <div className="portfolio-intro-copy">
            <p className="portfolio-intro-eyebrow">
              <span className="portfolio-intro-live-dot" />
              {english ? "SELECTED WORK / CICLOPYC" : "PROIECTE SELECTATE / CICLOPYC"}
            </p>
            <h1 className="portfolio-intro-title font-display font-bold">
              <span className="sr-only">{introTitle}</span>
              <LetterReveal text={introTitle} accentText={introAccent} className="block" />
            </h1>
            <p className="portfolio-intro-description">
              <span className="sr-only">{introDescription}</span>
              <LetterReveal text={introDescription} className="block" />
            </p>
            <div className="portfolio-intro-pills" role="list" aria-label={english ? "Project capabilities" : "Tipuri de proiecte"}>
              {introCapabilities.map((label, index) => (
                <motion.span
                  key={label}
                  role="listitem"
                  whileHover={{ y: -4, rotate: index === 1 ? 2 : -2 }}
                  className="portfolio-intro-pill"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </motion.span>
              ))}
            </div>
          </div>

          <div className="portfolio-intro-stats" role="group" aria-label={english ? "Portfolio at a glance" : "Portofoliu pe scurt"}>
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ y: -5, rotate: 0.7 }}
              className="portfolio-intro-stat portfolio-intro-stat-featured"
            >
              <div className="portfolio-intro-stat-top">
                <span>{english ? "IN THE PORTFOLIO" : "ÎN PORTOFOLIU"}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <div className="portfolio-intro-stat-bottom">
                <strong>{projectCount}</strong>
                <span>{english ? "selected projects" : "proiecte selectate"}</span>
              </div>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              whileHover={{ y: -5, rotate: -1 }}
              className="portfolio-intro-stat portfolio-intro-stat-small"
            >
              <span className="portfolio-intro-live-dot" />
              <strong>{liveProjectCount}</strong>
              <span>{english ? "live websites" : "site-uri live"}</span>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.54, duration: 0.5 }}
              whileHover={{ y: -5, rotate: 1 }}
              className="portfolio-intro-stat portfolio-intro-stat-small"
            >
              <span className="portfolio-intro-case-mark">01</span>
              <strong>{english ? "CASE STUDY" : "STUDIU DE CAZ"}</strong>
              <span>{english ? "interactive deep dive" : "analiză interactivă"}</span>
            </motion.article>
            <span className="portfolio-intro-floating-pill">
              {english ? "BUILT TO PERFORM" : "GÂNDITE SĂ CONTEZE"}
            </span>
          </div>
        </div>

        <div id="portfolio-gallery-section" className="portfolio-gallery portfolio-gallery-dark mt-14">
          <AnimatePresence mode="wait">
            {!folderOpen ? (
              <motion.button
                key="portfolio-folder"
                type="button"
                aria-label={english ? "Open the project folder" : "Deschide dosarul proiectelor"}
                aria-expanded={false}
                onClick={() => setFolderOpen(true)}
                initial={{ opacity: 0, y: 18, rotateX: -8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -28, rotateX: 14, scale: .96 }}
                transition={{ duration: .45, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: .985 }}
                style={{ transformOrigin: "bottom", transformPerspective: 1000 }}
                className="portfolio-folder-launcher"
              >
                <span className="portfolio-folder-tab">CICLOPYC / PORTOFOLIU</span>
                <span className="portfolio-folder-label">{english ? "PORTFOLIO / DELIVERED PROJECTS" : "PORTOFOLIU / PROIECTE LIVRATE"}</span>
                <span className="portfolio-folder-title">{english ? "Delivered projects" : "Proiecte livrate"}</span>
                <span className="portfolio-folder-count">{String(liveProjects.length).padStart(2, "0")} {english ? "PROJECTS" : "PROIECTE"}</span>
                <span className="portfolio-folder-action">{english ? "OPEN FOLDER" : "DESCHIDE DOSARUL"} <ChevronDown /></span>
              </motion.button>
            ) : (
              <motion.div
                key="portfolio-gallery-open"
                id="portfolio-carousel"
                initial={{ opacity: 0, y: 30, rotateX: 9, scale: .97 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, rotateX: -5, scale: .98 }}
                transition={{ duration: .55, ease: "easeOut" }}
                style={{ transformOrigin: "top", transformPerspective: 1400 }}
                className={`portfolio-gallery-open ${viewMode === "detail" ? "is-detail" : ""}`}
              >
                <button
                  type="button"
                  aria-label={english ? (viewMode === "detail" ? "Close gallery" : "Close project folder") : (viewMode === "detail" ? "Închide galeria" : "Închide dosarul proiectelor")}
                  onClick={() => {
                    setViewMode("gallery");
                    setFolderOpen(false);
                  }}
                  className="portfolio-gallery-close"
                >
                  <X />
                </button>

                {viewMode === "detail" && (
                  <div className="portfolio-detail-toolbar">
                    <Button type="button" variant="ghost" onClick={() => setViewMode("gallery")} className="rounded-full">
                      <ArrowLeft /> {english ? "Back to gallery" : "Înapoi la fotografii"}
                    </Button>
                    <span>{String(activeIndex + 1).padStart(2, "0")} / {String(liveProjects.length).padStart(2, "0")}</span>
                  </div>
                )}

                <Carousel
                  opts={{ align: "center", loop: true }}
                  setApi={setCarouselApi}
                  aria-label={english ? "Projects in the CICLOPYC portfolio" : "Proiecte din portofoliul CICLOPYC"}
                  className="portfolio-carousel mx-auto max-w-6xl"
                >
                  <CarouselContent className="portfolio-carousel-track">
                    {localizedProjects.map((project, index) => {
                      const rawDistance = index - activeIndex;
                      const halfLength = liveProjects.length / 2;
                      const distance = rawDistance > halfLength
                        ? rawDistance - liveProjects.length
                        : rawDistance < -halfLength
                          ? rawDistance + liveProjects.length
                          : rawDistance;
                      const absoluteDistance = Math.abs(distance);
                      const scale = Math.max(.78, 1 - absoluteDistance * .1);
                      const opacity = Math.max(.16, 1 - absoluteDistance * .3);

                      return (
                        <CarouselItem key={project.name} className="portfolio-project-slide basis-[84%] sm:basis-[78%] lg:basis-[74%]">
                          <motion.div
                            animate={{
                              opacity,
                              rotateY: -distance * 17,
                              scale,
                              z: -absoluteDistance * 70,
                            }}
                            transition={{ type: "spring", stiffness: 170, damping: 24 }}
                            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                            className="portfolio-carousel-card"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {viewMode === "gallery" ? (
                                <motion.button
                                  key={`photo-${project.name}`}
                                  type="button"
                                  onClick={() => openProjectDetails(index)}
                                  aria-label={english ? `Open details for ${project.name}` : `Deschide detaliile proiectului ${project.name}`}
                                  initial={{ opacity: 0, y: 22, scale: .96, filter: "blur(8px)" }}
                                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                                  exit={{ opacity: 0, y: -12, scale: .98, filter: "blur(5px)" }}
                                  transition={{ duration: .38, ease: [.22, 1, .36, 1] }}
                                  whileTap={{ scale: .985 }}
                                  whileHover={{ y: -5, scale: 1.01 }}
                                  className="portfolio-photo-card"
                                >
                                  <img src={project.image} alt={`${english ? "Project" : "Proiectul"} ${project.name}`} loading="lazy" width={1536} height={1024} />
                                  <span className="portfolio-photo-title">{project.name}</span>
                                  {index === activeIndex && <span className="portfolio-photo-prompt" aria-hidden="true">CLICK</span>}
                                </motion.button>
                              ) : (
                                <motion.article
                                  key={`detail-${project.name}`}
                                  initial={{ opacity: 0, y: 20, scale: .975, filter: "blur(6px)" }}
                                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                                  exit={{ opacity: 0, y: -10, scale: .99, filter: "blur(4px)" }}
                                  whileHover={{ y: -4 }}
                                  transition={{ duration: .42, ease: [.22, 1, .36, 1] }}
                                  className="portfolio-slide overflow-hidden rounded-3xl border border-border bg-card"
                                >
                                  <div className="portfolio-slide-image">
                                    <img src={project.image} alt={`${english ? "Project" : "Proiectul"} ${project.name}`} loading="lazy" width={1536} height={1024} />
                                    <span className="portfolio-slide-number">{project.number}</span>
                                    <span className="portfolio-slide-category">{project.category}</span>
                                  </div>
                                  <div className="portfolio-slide-details">
                                    <div>
                                      <p className="eyebrow">{project.number} / PORTOFOLIU</p>
                                      <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{project.name}</h2>
                                      <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{project.copy}</p>
                                    </div>
                                    <div className="portfolio-slide-stats">
                                      {project.stats.map(([value, label]) => (
                                        <div key={label} className="rounded-xl border border-border bg-background/60 p-3 text-center">
                                          <b className="font-display text-sm md:text-base">{value}</b>
                                          <p className="mt-1 text-[9px] uppercase text-muted-foreground">{label}</p>
                                        </div>
                                      ))}
                                    </div>
                                    {project.isLive ? (
                                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="portfolio-project-link">
                                        <Globe /> {english ? "Visit website" : "Vizitează site-ul"} <ArrowUpRight />
                                      </a>
                                    ) : (
                                      <Button type="button" disabled className="mt-6 h-12 w-fit rounded-xl">
                                        <Globe /> {english ? "Link coming soon" : "Link activ în curând"}
                                      </Button>
                                    )}
                                  </div>
                                </motion.article>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselPrevious aria-label={english ? "Previous project" : "Proiectul anterior"} className="left-3 top-1/2 z-10 h-11 w-11 -translate-y-1/2 border-border bg-card/90 shadow-lg md:left-6" />
                  <CarouselNext aria-label={english ? "Next project" : "Proiectul următor"} className="right-3 top-1/2 z-10 h-11 w-11 -translate-y-1/2 border-border bg-card/90 shadow-lg md:right-6" />
                </Carousel>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: .7 }}
          className="portfolio-case-study portfolio-case-study-light"
          aria-labelledby="project-of-month-title"
        >
          <div className="portfolio-case-image">
            <img src={projectOfMonth.image} alt={`${english ? "Project of the month" : "Proiectul lunii"}: ${projectOfMonth.name}`} loading="lazy" width={1536} height={1024} />
            <span className="portfolio-case-image-label">{english ? "PROJECT OF THE MONTH" : "PROIECTUL LUNII"} <i /> {english ? "CASE STUDY" : "STUDIU DE CAZ"}</span>
          </div>
          <div className="portfolio-case-content">
            <div className="portfolio-case-overview">
              <div>
                <p className="eyebrow">{projectOfMonth.category} / {english ? "CASE STUDY" : "STUDIU DE CAZ"}</p>
                <h2 id="project-of-month-title" className="mt-3 font-display text-3xl font-bold md:text-5xl">{projectOfMonth.name}</h2>
              </div>
              <p>{english ? "We turned EcoGarage's offer into an online store with a simple path: customers browse products, choose what they need and head to checkout." : "Am transformat oferta EcoGarage într-un magazin online cu un traseu simplu: clientul explorează produsele, alege ce îi trebuie și ajunge la checkout."}</p>
            </div>
            <div className="portfolio-case-grid">
              <article className="portfolio-case-card">
                <div className="portfolio-case-card-heading">
                  <span className="portfolio-case-card-number">01</span>
                  <span className="portfolio-case-label">{english ? "THE CHALLENGE" : "PROVOCAREA"}</span>
                </div>
                <h3>{english ? "From product range to the right part" : "De la ofertă la produsul potrivit"}</h3>
                <p>{english ? "Auto parts and accessories should be easy to browse. Without a clear journey, customers can struggle to find the right product and understand how to complete their purchase." : "O ofertă de piese și accesorii auto trebuie să fie ușor de explorat. Fără un parcurs clar, clientul poate întâmpina dificultăți în a găsi produsul și în a înțelege cum continuă cumpărarea."}</p>
              </article>
              <article className="portfolio-case-card">
                <div className="portfolio-case-card-heading">
                  <span className="portfolio-case-card-number">02</span>
                  <span className="portfolio-case-label">{english ? "WHAT WE BUILT" : "CE AM CONSTRUIT"}</span>
                </div>
                <h3>{english ? "A store with a clear direction" : "Un magazin cu direcție clară"}</h3>
                <p>{english ? "We organised products in an online store and connected browsing directly to checkout. Each step makes the next action clear, without unnecessary detours." : "Am organizat produsele într-un magazin online și am legat explorarea ofertei de checkout. Fiecare pas îl ajută pe vizitator să știe ce poate face în continuare, fără ocoluri inutile."}</p>
              </article>
              <article className="portfolio-case-card">
                <div className="portfolio-case-card-heading">
                  <span className="portfolio-case-card-number">03</span>
                  <span className="portfolio-case-label">{english ? "THE RESULT" : "BENEFICIUL"}</span>
                </div>
                <h3>{english ? "Products available online" : "O ofertă disponibilă online"}</h3>
                <p>{english ? "The owner now has a dedicated channel to present and sell products. Customers can browse the range and reach checkout at any time." : "Proprietarul are acum un canal dedicat prezentării și vânzării produselor. Clienții pot parcurge oferta și ajunge la checkout, iar site-ul rămâne accesibil oricând."}</p>
              </article>
            </div>
            <article className="portfolio-growth-card" aria-labelledby="ecogarage-growth-title">
              <div className="portfolio-growth-heading">
                <div>
                  <p className="portfolio-growth-eyebrow">{english ? "SIMULATION / FICTIONAL SCENARIO" : "SIMULARE / SCENARIU FICTIV"}</p>
                  <h3 id="ecogarage-growth-title">{english ? "Online orders after website launch" : "Comenzi online după lansarea website-ului"}</h3>
                </div>
                <span className="portfolio-growth-badge">{english ? "ILLUSTRATIVE DATA" : "DATE DEMONSTRATIVE"}</span>
              </div>
              <div className="portfolio-growth-summary">
                <div className="portfolio-growth-stat">
                  <strong>24 <span>→</span> 320</strong>
                  <span>{english ? "illustrative orders / month · months 1–12" : "comenzi ilustrative / lună · lunile 1–12"}</span>
                </div>
                <div className="portfolio-growth-stat">
                  <strong>780 <span>→</span> 10,500</strong>
                  <span>{english ? "illustrative website visits · months 1–12" : "vizite ilustrative pe site · lunile 1–12"}</span>
                </div>
              </div>
              <div className="portfolio-growth-legend" aria-hidden="true">
                <span><i className="portfolio-growth-key orders" />{ecogarageGrowthConfig.orders.label}</span>
                <span><i className="portfolio-growth-key visits" />{ecogarageGrowthConfig.visits.label}</span>
              </div>
              <ChartContainer
                config={ecogarageGrowthConfig}
                className="portfolio-growth-chart"
                aria-label={english ? "Illustrative chart with fictional EcoGarage website visits and monthly orders over 12 months" : "Grafic demonstrativ cu vizite pe site și comenzi lunare fictive EcoGarage, pe parcursul a 12 luni"}
              >
                <AreaChart data={ecogarageGrowthData} margin={{ top: 12, right: 12, bottom: 4, left: 0 }}>
                  <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 5" />
                  <XAxis dataKey="month" tickFormatter={(value) => String(value).padStart(2, "0")} tickLine={false} axisLine={false} tickMargin={10} minTickGap={8} />
                  <YAxis yAxisId="orders" domain={[0, 350]} ticks={[0, 70, 140, 210, 280, 350]} tickLine={false} axisLine={false} width={36} />
                  <YAxis yAxisId="visits" orientation="right" domain={[0, 12000]} ticks={[0, 3000, 6000, 9000, 12000]} tickLine={false} axisLine={false} width={46} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                  <Area
                    yAxisId="visits"
                    type="monotone"
                    dataKey="visits"
                    stroke="var(--color-visits)"
                    fill="var(--color-visits)"
                    fillOpacity={0}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                  <Area
                    yAxisId="orders"
                    type="monotone"
                    dataKey="orders"
                    stroke="var(--color-orders)"
                    fill="var(--color-orders)"
                    fillOpacity={0.2}
                    strokeWidth={3}
                    dot={{ fill: "var(--color-orders)", strokeWidth: 2, r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ChartContainer>
              <p className="portfolio-growth-disclaimer">
                {english ? "All values are fictional and illustrative only; they are not results measured or reported by EcoGarage." : "Toate valorile sunt fictive și strict ilustrative; nu reprezintă rezultate măsurate sau raportate de EcoGarage."}
              </p>
            </article>
            <a href={projectOfMonth.url} target="_blank" rel="noopener noreferrer" className="portfolio-project-link mt-8">
              <Globe /> {english ? "Explore EcoGarage" : "Explorează EcoGarage"} <ArrowUpRight />
            </a>
          </div>
        </motion.section>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl border border-primary/50 bg-card p-8 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-5">
            <img src={commerceImage} alt="" className="hidden size-16 rounded-2xl border border-border object-cover sm:block" />
            <div>
              <p className="text-[10px] font-bold text-primary">{english ? "THE NEXT PROJECT" : "URMĂTORUL PROIECT"}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{english ? "Yours could be next." : "Al tău poate fi aici."}</h3>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">{english ? "Request a free audit and we'll show you what your online presence could become." : "Cere un audit gratuit și îți arătăm exact ce poate deveni prezența ta online."}</p>
            </div>
          </div>
          <Link to="/" hash="contact">
            <Button className="h-12 rounded-xl bg-primary px-6 font-bold text-primary-foreground shadow-sm hover:bg-primary/90">{english ? "Request a free audit" : "Cere audit gratuit"} <ArrowUpRight /></Button>
          </Link>
        </motion.div>
    </main>
    <SiteFooter />
    </>
  );
}
