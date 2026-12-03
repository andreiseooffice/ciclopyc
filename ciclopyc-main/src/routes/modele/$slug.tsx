import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { SiteFooter } from "@/components/site-footer";
import { ServiceScene } from "@/components/service-scene";
import { serviceModels } from "@/lib/service-models";
import { useLanguage } from "@/lib/language-context";

const EMAIL = "office.andrei.seo@gmail.com";
const WHATSAPP = "40752927479";

export const Route = createFileRoute("/modele/$slug")({
  head: () => ({
    meta: [
      { title: "Servicii digitale — CICLOPYC" },
      {
        name: "description",
        content: "Website-uri, magazine online, aplicații și automatizări create pentru afacerea ta.",
      },
    ],
  }),
  component: ServiceModelPage,
});

function ServiceModelPage() {
  const { slug } = Route.useParams();
  const { language } = useLanguage();
  const english = language === "en";
  const model = serviceModels.find((item) => item.slug === slug);

  useEffect(() => {
    if (model) document.title = `${model[english ? "en" : "ro"].name} — CICLOPYC`;
  }, [english, model]);

  if (!model) {
    return (
      <main className="service-sales-shell grid min-h-screen place-items-center px-5 text-center">
        <div>
          <p className="eyebrow">{english ? "SERVICE UNAVAILABLE" : "SERVICIU INDISPONIBIL"}</p>
          <h1 className="mt-3 font-display text-4xl font-bold">
            {english ? "We couldn't find this service." : "Nu am găsit acest serviciu."}
          </h1>
          <Link to="/" hash="shop" className="mt-6 inline-flex items-center gap-2 underline underline-offset-4">
            <ArrowLeft className="size-4" />
            {english ? "Back to services" : "Înapoi la servicii"}
          </Link>
        </div>
      </main>
    );
  }

  const content = model[english ? "en" : "ro"];
  const index = serviceModels.findIndex((item) => item.slug === model.slug);
  const subject = english ? `Project enquiry: ${content.name}` : `Solicitare ofertă: ${content.name}`;
  const body = english
    ? `Hi, I’d like to discuss a ${content.name} project.`
    : `Bună ziua, aș dori să discutăm despre un proiect de ${content.name}.`;
  const emailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsappHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`;

  return (
    <div className="service-sales-shell">
      <main className={`service-page service-page-${model.slug} min-h-screen`}>
        <nav className="service-topline mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8" aria-label={english ? "Service navigation" : "Navigație serviciu"}>
          <Link to="/" hash="shop" className="service-back-link inline-flex items-center gap-2">
            <ArrowLeft className="size-4" />
            {english ? "All services" : "Toate serviciile"}
          </Link>
        </nav>

        <section className="service-hero relative overflow-hidden">
          <div className="service-hero-grid" aria-hidden="true" />
          <div className="service-hero-inner relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-12 pt-5 md:px-8 md:pb-20 lg:min-h-[650px] lg:grid-cols-[.9fr_1.1fr] lg:gap-2 lg:pt-0">
            <div className="service-hero-copy relative z-10">
              <p className="service-index">
                <span>0{index + 1}</span> / {content.category}
              </p>
              <h1 className="service-title mt-5 max-w-3xl font-display font-semibold leading-[.9]">
                {content.name}<span>.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">{content.summary}</p>
              <p className="service-audience mt-5 max-w-xl text-sm leading-6">
                <span>{english ? "IDEAL FOR" : "IDEAL PENTRU"}</span> {content.audience}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={emailHref} className="service-cta-primary">
                  {english ? "Request a quote" : "Cere o ofertă"} <ArrowUpRight />
                </a>
                <Link to="/portofoliu" className="service-cta-secondary">
                  {english ? "View our work" : "Vezi portofoliul"} <ArrowUpRight />
                </Link>
              </div>
            </div>

            <figure className="service-stage relative min-h-[260px] sm:min-h-[380px] lg:min-h-[560px]" aria-label={content.detailImageAlt}>
              <ServiceScene kind={model.slug} image={model.detailImage} />
              <figcaption className="service-stage-caption absolute bottom-4 left-0 right-0 z-20 flex items-center justify-between px-1 text-[10px] font-bold uppercase">
                <span>{content.category}</span><span>0{index + 1} / 04</span>
              </figcaption>
              <span className="service-stage-mark absolute right-0 top-3 z-20 font-display text-[11px] font-semibold">CICLOPYC / 2026</span>
            </figure>
          </div>
        </section>

        <section className="service-feature-band border-y border-border" aria-label={english ? "Service highlights" : "Avantajele serviciului"}>
          <div className="mx-auto grid max-w-7xl gap-3 px-5 py-5 sm:grid-cols-3 md:px-8">
            {content.features.map((feature) => (
              <div key={feature} className="service-feature-card flex min-h-24 items-start gap-4 rounded-xl border border-border p-5">
                <span className="service-feature-icon"><Check className="size-4" /></span>
                <span className="text-sm font-semibold leading-6">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="service-process section-shell">
          <div className="service-process-heading">
            <p className="eyebrow">{english ? "A SIMPLE PROCESS" : "UN PROCES SIMPLU"}</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">
              {english ? "From first idea to launch." : "De la prima idee la lansare."}
            </h2>
          </div>
          <div className="service-process-list mt-10 grid gap-3 md:grid-cols-3">
            {content.steps.map((step, stepIndex) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: stepIndex * 0.08, duration: 0.45 }}
                className="service-process-step rounded-2xl border border-border p-6 md:p-7"
              >
                <span className="service-process-count font-display text-5xl font-bold">0{stepIndex + 1}</span>
                <h3 className="mt-7 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="service-contact" className="service-sales-cta mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
          <div className="service-sales-cta-inner grid gap-8 rounded-3xl border border-border p-7 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <p className="eyebrow">{english ? "LET'S BUILD IT" : "HAI SĂ-L CONSTRUIM"}</p>
              <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight md:text-5xl">{content.ctaTitle}</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{content.ctaDescription}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col">
              <a href={emailHref} className="service-cta-primary">
                {english ? "Email us" : "Scrie-ne"} <ArrowUpRight />
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="service-cta-secondary">
                WhatsApp <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
