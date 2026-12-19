import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Globe, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { SiteFooter } from "@/components/site-footer";
import hotelAlveraImage from "@/assets/hotel-alvera.jpg";
import ironhomegymImage from "@/assets/iron-homegym.jpg";
import ecogarageImage from "@/assets/eco-garage.jpg";
import edenImage from "@/assets/eden-restaurant.jpg";
import noirImage from "@/assets/noir-salon.jpg";
import hairdressImage from "@/assets/template-beauty.jpg";
import { useLanguage } from "@/lib/language-context";

type PortfolioProject = {
  name: string;
  category: string;
  url: string;
  copy: string;
  image: string;
  isLive: boolean;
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
  isLive: true,
};

const liveProjects: PortfolioProject[] = [
  {
    name: "Eden Garden",
    category: "RESTAURANT",
    url: "https://suceava-charm.vercel.app/",
    copy: "Un site bun pentru un restaurant bun. Atmosferă caldă, meniu imersiv și rezervări în câteva secunde.",
    image: edenImage,
    isLive: true,
  },
  {
    name: "Noir Nail Salon",
    category: "SALON & BEAUTY",
    url: "https://noirenail.vercel.app/",
    copy: "O prezență digitală elegantă, cu programări online fluide și o galerie care vinde înainte ca clientul să intre pe ușă.",
    image: noirImage,
    isLive: true,
  },
  {
    name: "Hotel Alvera",
    category: "HOTEL & HOSPITALITY",
    url: "https://alvera-hotel.vercel.app/",
    copy: "O platformă premium pentru un hotel contemporan, cu prezentare clară, atmosferă elegantă și acces rapid către informațiile esențiale.",
    image: hotelAlveraImage,
    isLive: true,
  },
  {
    name: "Iron Home",
    category: "Gym & Fitness",
    url: "https://ironhomegym.vercel.app/",
    copy: "Un magazin online modern pentru echipamente de fitness, construit pentru vânzări rapide și promovarea produselor, cu un design original mulat pe brand Iron Home.",
    image: ironhomegymImage,
    isLive: true,
  },
  {
    name: "Hairdress Salon",
    category: "HAIR SALON",
    url: "https://hairdress.vercel.app",
    copy: "Un salon de coafură cu o prezență online elegantă, pregătită să prezinte serviciile și să transforme vizitatorii în programări.",
    image: hairdressImage,
    isLive: false,
  },
  {
    name: "Frizeria Vio",
    category: "FRIZERIE",
    url: "https://frizeriavio.vercel.app",
    copy: "Un site pentru frizeria Vio, conceput să prezinte serviciile și să facă mai ușor primul pas către o programare.",
    image: noirImage,
    isLive: false,
  },
  projectOfMonth,
];

function Portofoliu() {
  const { language } = useLanguage();
  const english = language === "en";
  const introTitle = english
    ? "Digital experiences that move business forward."
    : "Experiențe digitale care duc afacerile mai departe.";
  const introDescription = english
    ? "From the first click to the next conversion: explore the websites, online stores and digital systems in our portfolio."
    : "De la primul click la următoarea conversie: explorează site-urile, magazinele online și sistemele digitale din portofoliul nostru.";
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
    }))
    : liveProjects;
  const [viewMode, setViewMode] = useState<"gallery" | "detail">("gallery");
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      <section className="portfolio-library-section section-shell pt-28 pb-16">
        <Link to="/">
          <Button variant="ghost" className="mb-8 -ml-3 rounded-xl text-xs text-muted-foreground"><ArrowLeft /> {english ? "Back home" : "Înapoi acasă"}</Button>
        </Link>
        <div className="portfolio-intro-copy">
          <p className="portfolio-intro-eyebrow">
            {english ? "SELECTED WORK" : "PROIECTE SELECTATE"}
          </p>
          <h1 className="portfolio-intro-title font-display font-bold">{introTitle}</h1>
          <p className="portfolio-intro-description">{introDescription}</p>
        </div>

        <div id="portfolio-gallery-section" className="portfolio-gallery mt-10">
          {viewMode === "detail" && (
            <div className="portfolio-detail-toolbar">
              <Button type="button" variant="ghost" onClick={() => setViewMode("gallery")} className="rounded-full">
                <ArrowLeft /> {english ? "Back to projects" : "Înapoi la proiecte"}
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
              {localizedProjects.map((project, index) => (
                <CarouselItem key={project.name} className="portfolio-project-slide basis-[94%] sm:basis-[88%] lg:basis-[82%]">
                  <div className={`portfolio-carousel-card ${index === activeIndex ? "is-active" : ""}`}>
                    {viewMode === "gallery" ? (
                      <button
                        type="button"
                        onClick={() => openProjectDetails(index)}
                        aria-label={english ? `Open details for ${project.name}` : `Deschide detaliile proiectului ${project.name}`}
                        className="portfolio-photo-card"
                      >
                        <img src={project.image} alt={`${english ? "Project" : "Proiectul"} ${project.name}`} loading="lazy" width={1536} height={1024} />
                        <span className="portfolio-photo-title">{project.name}</span>
                        <span className="portfolio-photo-category">{project.category}</span>
                      </button>
                    ) : (
                      <article className="portfolio-slide">
                        <div className="portfolio-slide-image">
                          <img src={project.image} alt={`${english ? "Project" : "Proiectul"} ${project.name}`} loading="lazy" width={1536} height={1024} />
                        </div>
                        <div className="portfolio-slide-details">
                          <p className="eyebrow">{project.category}</p>
                          <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{project.name}</h2>
                          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{project.copy}</p>
                          {project.isLive ? (
                            <a href={project.url} target="_blank" rel="noopener noreferrer" className="portfolio-project-link">
                              <Globe /> {english ? "Visit website" : "Vizitează site-ul"} <ArrowUpRight />
                            </a>
                          ) : (
                            <Button type="button" disabled className="mt-6 h-12 w-fit rounded-xl">
                              <Globe /> {english ? "Coming soon" : "În curând"}
                            </Button>
                          )}
                        </div>
                      </article>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              aria-label={english ? "Previous project" : "Proiectul anterior"}
              className="portfolio-carousel-control left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 border-border bg-card shadow-sm md:left-6 md:flex"
            />
            <CarouselNext
              aria-label={english ? "Next project" : "Proiectul următor"}
              className="portfolio-carousel-control right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 border-border bg-card shadow-sm md:right-6 md:flex"
            />
          </Carousel>
        </div>
        <section className="portfolio-cta" aria-labelledby="portfolio-cta-title">
          <div className="portfolio-cta-copy">
            <p className="portfolio-cta-eyebrow">{english ? "HAVE A PROJECT IN MIND?" : "AI UN PROIECT ÎN MINTE?"}</p>
            <h2 id="portfolio-cta-title">
              {english ? "Let's make your next idea real." : "Hai să transformăm ideea ta în realitate."}
            </h2>
            <p>
              {english
                ? "Tell us about the website, online store or digital tool you need. We can talk through your goals and the right next steps."
                : "Povestește-ne despre site-ul, magazinul online sau instrumentul digital de care ai nevoie. Discutăm obiectivele tale și pașii potriviți."}
            </p>
            <div className="portfolio-cta-services" aria-label={english ? "Project types" : "Tipuri de proiecte"}>
              <span>{english ? "Websites" : "Site-uri web"}</span>
              <span>{english ? "Online stores" : "Magazine online"}</span>
              <span>{english ? "Web apps" : "Aplicații web"}</span>
            </div>
          </div>
          <div className="portfolio-cta-action">
            <p className="portfolio-cta-action-label">{english ? "YOUR NEXT STEP" : "URMĂTORUL TĂU PAS"}</p>
            <Link to="/" hash="contact" className="portfolio-cta-primary">
              {english ? "Let's talk about your project" : "Hai să vorbim despre proiectul tău"}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a className="portfolio-cta-email" href="mailto:office.andrei.seo@gmail.com">
              <Mail aria-hidden="true" />
              {english ? "Or email us directly" : "Sau scrie-ne direct pe e-mail"}
            </a>
            <span className="portfolio-cta-note">{english ? "A clear first step, with no pressure." : "Un prim pas clar, fără presiune."}</span>
          </div>
        </section>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
