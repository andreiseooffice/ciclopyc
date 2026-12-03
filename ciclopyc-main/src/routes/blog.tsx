import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronDown, Clock3 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LetterReveal } from "@/components/letter-reveal";
import { SiteFooter } from "@/components/site-footer";
import websiteArticleImage from "@/assets/unsplash-website-editorial.jpg";
import investmentArticleImage from "@/assets/unsplash-agency-investment.jpg";
import planningArticleImage from "@/assets/unsplash-service-planning.jpg";
import { useLanguage } from "@/lib/language-context";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — CICLOPYC" },
      { name: "description", content: "Ghiduri clare despre website-uri, achiziția unui site și alegerea pachetului potrivit pentru afacerea ta." },
      { property: "og:title", content: "Blog — CICLOPYC" },
      { property: "og:description", content: "Idei practice pentru o prezență online mai clară, mai rapidă și mai convingătoare." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const articles = [
  {
    number: "01",
    topic: "Situația actuală",
    category: "DIGITALIZARE",
    title: "De ce ai nevoie de un website?",
    image: websiteArticleImage,
    imageAlt: "Laptop deschis pe un spațiu de lucru creativ",
    intro: "Digitalizarea accelerată din ultimii 10 ani a transformat serviciile de software într-o necesitate pentru toate firmele la nivel global. Încet dar sigur, traficul de clienți crește rapid doar din zona online.",
    readTime: "6 min citire",
    sections: [
      ["Pentru că chiar acum cineva te caută", "Undeva de acasă, cineva are nevoie de serviciul pe care îl oferi. Ce face? Caută pe Google, bineînțeles. Însă nu te găsește dacă tu nu vrei să fii găsit, așa că deschide primul website din căutări și ajunge direct la concurența ta. Practic ce s-a întâmplat? Faptul că poate ai deja vechime în zonă și afacerea este cunoscută nu te-a ajutat deoarece online, nu exiști. Însă acum poți schimba asta."],
      ["Pentru că lucrează pentru tine", "Un site bun răspunde înainte ca vizitatorul să întrebe: ce vinzi, pentru cine este, cât durează, cât costă și cum poate începe. Așa nu vei mai pierde timp cu explicații repetitive, iar clienții potriviți vor ajunge mai repede la următorul pas. Simplu și eficient, fără apeluri inutile, fără mesaje deranjante."],
      ["Pentru că nu cumperi doar un site", "Cumperi imagine și rezultate. Paginile bine scrise pentru servicii, locație și prezentare construiesc vizibilitatea și transformă căutările în conversații reale. Publicarea unei afaceri online transformă audiența sa de la câteva sute la milioane de oameni care citesc, se uită, se interesează."],
    ],
    conclusion: "Dacă ai o ofertă clară, clienți care caută informații online sau o afacere pe care vrei să o crești, probabil ai nevoie de un website. Nu trebuie să începi cu ceva complicat. Ai nevoie de o fundație clară, credibilă și ușor de folosit.",
  },
  {
    number: "02",
    topic: "Software as a Service",
    category: "SaaS",
    title: "Ce înseamnă Software-as-a-Service?",
    image: investmentArticleImage,
    imageAlt: "Echipă care discută un proiect la masă",
    intro: "Când cumperi un serviciu software, nu cumperi doar o platformă și un domeniu. Cumperi un instrument care trebuie să lucreze pentru afacerea ta în fiecare zi.",
    readTime: "7 min citire",
    sections: [
      ["Structură", "Înainte de design, un serviciu software are nevoie de logică. Stabilim ce trebuie să afle vizitatorul, ce acțiune vrem să facă și îl ghidăm acolo. Structura potrivită elimină confuzia și face oferta ușor de înțeles, accesat și cumpărat."],
      ["Design și identitate", "Interfața pe care o primești este construită în jurul brandului tău: culori, tipografie, imagini, ton și ierarhie vizuală. Designul nu este decor; el transmite nivelul de atenție pe care îl vei acorda clientului și face diferența dintre o pagină generică și una construită de o echipă care știe ce are de făcut."],
      ["Dezvoltare, performanță și viteză", "Platforma trebuie să se încarce rapid, să funcționeze corect pe telefon și să fie accesibil pentru motoarele de căutare. Un website cumpărat corect include implementare tehnică, formulare funcționale, pagini responsive și verificări înainte de lansare. De aceea oferim mentenanță și suport tehnic 24/7 pe toată perioada contractului de lucru."],
      ["Lansare și control", "La final primești serviciul testat, configurat și pregătit pentru utilizare. În funcție de pachet, poți primi și instruire, mentenanță avansată, monitorizare sau îmbunătățiri și actualizări constante. Important este să știi ce deții și cum poate evolua chiar și după lansare."],
    ],
    conclusion: "O colaborare bună îți lasă mai mult decât un link. Îți lasă un sistem clar de prezentare și conversie, simplu de înțeles și folosit pentru oricine, care va lucra în locul tău continuu pentru a atrage, convinge și servi clienți mai bine.",
  },
  {
    number: "03",
    topic: "Despre noi",
    category: "CINE LIVREAZĂ",
    title: "Cine suntem și ce ne motivează",
    image: planningArticleImage,
    imageAlt: "Colaborare pentru planificarea unui proiect digital",
    intro: "Povestea noastră a început cu doi colegi pasionați de informatică și dezvoltare a softurilor moderne. În timp, cererea pieții ne-a adus mai aproape de cei pe care urmărim să-i ajutăm, așa că ne-am extins echipa, cunoștințele și orizontul.",
    readTime: "8 min citire",
    sections: [
      ["Cum lucrăm", "Procesul prin care trece fiecare dintre client al nostru este simplu și clar. Începem cu o discuție telefonică sau un apel zoom în care clientul decide, ajutat de noi dacă e cazul, elementele de design, aspectul exterior, numărul paginilor și ce funcționalități dorește pe site. Semnăm contractul de lucru, iar în cel mai scurt timp echipa noastră de dezvoltatori construiește serviciul. La final, livrăm produsul și emitem factura."],
      ["Ce platforme folosim", "În dezvoltarea serviciilor cu marca noastră folosim platforme de ultimă generație pentru cea mai bună performanță. Cele mai populare modele, recomandate de specialiști IT din stackul nostru sunt VS Code, Supabase, Firebase, Codex, Webflow și altele din aceeași generație."],
      ["Procesul prin care trec clienții noștri", "De la momentul semnării contractului, un membru al echipei se va ocupa de client și îl va ține la curent cu stadiile proiectului . Clientul primește un formular în care poate bifa tot ce dorește pentru platforma sa și completa cu informațiile de care avem noi nevoie. Pe toată durata procesului, ne ținem clienții la curent cu evoluția construcției. După emiterea facturii, oferim garanție și mentenanță."],
      ["Ce oferim fiecărui client", "Fiecare colaborator al nostru primește întâi oferta noastră, contractul de lucru, factura și garanția pentru că vrem să fim cât se poate de transparenți cu partenerii noștri."],
    ],
    conclusion: "Poți începe cu un pachet potrivit momentului actual și îl poți extinde pe măsură ce afacerea crește. Un website bun este o investiție care se dezvoltă împreună cu tine, nu o decizie definitivă luată într-o singură zi.",
  },
];

function Blog() {
  const { language } = useLanguage();
  const english = language === "en";
  const localizedArticles = english
    ? articles.map((article, index) => {
      const translations = [
        {
          topic: "The digital landscape",
          category: "DIGITAL GROWTH",
          title: "Why does your business need a website?",
          imageAlt: "Laptop open on a creative workspace",
          intro: "The rapid shift to digital has made software and online services essential for businesses everywhere. More and more customers begin their search online.",
          readTime: "6 min read",
          sections: [
            ["Someone is looking for you right now", "A potential customer needs the service you provide. They search Google, but if you don't have a clear online presence, they find a competitor instead. Being known locally does not help if people cannot find you online. A website gives them a direct way to discover what you offer."],
            ["It works for you", "A good website answers the visitor's first questions: what you offer, who it's for, how long it takes, what it costs and how to get started. That means fewer repetitive explanations and a faster path to the right next step."],
            ["You're investing in more than a website", "You're investing in visibility and results. Clear pages for your services and location help people find you and turn searches into real conversations. An online presence can extend your reach well beyond your immediate network."],
          ],
          conclusion: "If you have a clear offer, customers searching online, or a business you want to grow, a website is likely the right next step. Start with a clear, credible and easy-to-use foundation.",
        },
        {
          topic: "Software as a Service",
          category: "SAAS",
          title: "What does Software as a Service mean?",
          imageAlt: "Team discussing a project around a table",
          intro: "When you invest in a software service, you are not just buying a platform and a domain. You are investing in a tool that should support your business every day.",
          readTime: "7 min read",
          sections: [
            ["Structure", "Before design comes logic. We decide what visitors need to know, what action they should take and how to guide them there. The right structure removes friction and makes your offer easy to understand and act on."],
            ["Design and identity", "Your interface is built around your brand: colours, typography, imagery, tone and visual hierarchy. Design is not decoration; it communicates how much care you put into your customer experience."],
            ["Development, performance and speed", "Your platform should load quickly, work well on mobile and be easy for search engines to understand. A well-built website includes functional forms, responsive pages and checks before launch."],
            ["Launch and control", "You receive a tested service, configured and ready to use. Depending on the package, that can include training, maintenance, monitoring and ongoing improvements. You should know what you own and how it can grow."],
          ],
          conclusion: "A good partnership gives you more than a link. It gives you a clear system for presenting your business and converting interest into action.",
        },
        {
          topic: "About us",
          category: "WHO WE ARE",
          title: "Who we are and what motivates us",
          imageAlt: "Collaborative planning for a digital project",
          intro: "Our story began with two colleagues passionate about computer science and modern software development. As more businesses asked for help, we grew our team, skills and ambitions.",
          readTime: "8 min read",
          sections: [
            ["How we work", "Every project starts with a clear conversation about design, pages and features. We agree on the scope, sign a contract and then build the service. At the end, we deliver the product and issue the invoice."],
            ["The platforms we use", "We use modern platforms and tools to deliver reliable performance. Depending on the project, that can include VS Code, Supabase, Firebase, Codex, Webflow and other tools in the same ecosystem."],
            ["The client journey", "From the moment we sign, a team member keeps you updated on the project's progress. You share the information we need through a clear form, and we keep you informed as the website takes shape."],
            ["What every client receives", "Every client gets a clear offer, a working agreement, an invoice and a warranty. We want every partnership to be transparent from the beginning."],
          ],
          conclusion: "Start with a package that fits your needs today and expand it as your business grows. A good website can grow with you.",
        },
      ][index];
      return { ...article, ...translations };
    })
    : articles;
  const topics = [english ? "All" : "Toate", ...localizedArticles.map((article) => article.topic)];
  const [activeTopic, setActiveTopic] = useState(english ? "All" : "Toate");
  const visibleArticles = activeTopic === (english ? "All" : "Toate")
    ? localizedArticles
    : localizedArticles.filter((article) => article.topic === activeTopic);
  const heroTitle = english
    ? "A good website is one that wins customers."
    : "Un website bun este un website care aduce clienți.";
  const heroAccent = english ? "wins customers." : "aduce clienți.";
  const heroDescription = english
    ? "Clear guides to help you understand what to invest in, what your business needs and how to take the next step online."
    : "Ghiduri clare pentru cei care vor să înțeleagă mai bine ce cumpără, de ce au nevoie și cum își pot construi următorul pas online.";

  useEffect(() => {
    setActiveTopic(english ? "All" : "Toate");
    document.title = english ? "Blog — CICLOPYC" : "Blog — CICLOPYC";
  }, [english]);

  return (
    <>
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <section className="relative overflow-hidden border-b border-border px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-14">
        <div className="relative mx-auto max-w-7xl">
          <Link to="/">
            <Button variant="ghost" className="-ml-3 mb-16 rounded-xl text-xs text-muted-foreground"><ArrowLeft /> {english ? "Back home" : "Înapoi acasă"}</Button>
          </Link>
          <div className="max-w-4xl">
            <p className="eyebrow">CICLOPYC / {english ? "DIGITAL INSIGHTS" : "IDEI DIGITALE"}</p>
            <h1 className="mt-5 font-editorial text-5xl font-normal leading-[.98] md:text-8xl">
              <span className="sr-only">{heroTitle}</span>
              <LetterReveal text={heroTitle} accentText={heroAccent} className="block" />
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
              <span className="sr-only">{heroDescription}</span>
              <LetterReveal text={heroDescription} className="block" />
            </p>
          </div>
          <div className="blog-filters mt-16 flex flex-wrap gap-2" role="group" aria-label={english ? "Filter articles" : "Filtrează articolele"}>
            {topics.map((topic) => (
              <button key={topic} type="button" aria-pressed={activeTopic === topic} onClick={() => setActiveTopic(topic)} className={`blog-filter px-4 py-2.5 text-xs font-bold uppercase ${activeTopic === topic ? "is-active" : ""}`}>
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8">
          {visibleArticles.map((article, index) => (
            <motion.details key={article.number} id={`articol-${article.number}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: index * 0.1, duration: 0.65 }} className="blog-article group overflow-hidden border-y border-border bg-card">
              <summary className="blog-summary grid lg:grid-cols-[.34fr_1fr]">
                <div className="blog-photo relative flex min-h-[230px] overflow-hidden lg:min-h-[360px]">
                  <img src={article.image} alt={article.imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-black/15" />
                  <div className="relative flex min-h-[230px] w-full flex-col justify-between p-5 md:p-7">
                    <span className="grid size-12 place-items-center bg-white font-display text-lg font-semibold text-foreground">{article.number}</span>
                    <div className="w-fit bg-white px-4 py-3 text-foreground">
                      <p className="text-[10px] font-bold text-signal">{article.category}</p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-3.5" />{article.readTime}</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-start justify-center p-6 md:p-10 lg:p-14">
                  <p className="eyebrow">{article.topic}</p>
                  <h2 className="mt-3 max-w-3xl font-editorial text-3xl font-normal leading-tight md:text-5xl">{article.title}</h2>
                  <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{article.intro}</p>
                  <span className="blog-read-action mt-7 inline-flex items-center gap-2 text-sm font-bold text-signal">
                    <span className="blog-read-open">{english ? "Read article" : "Citește articolul"}</span><span className="blog-read-close">{english ? "Close article" : "Închide articolul"}</span>
                    <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                  </span>
                </div>
              </summary>
              <div className="blog-expanded px-6 pb-7 md:px-10 md:pb-10 lg:pl-[36%] lg:pr-14">
                <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-2">
                  {article.sections.map(([heading, copy]) => (
                    <section key={heading}>
                      <h3 className="font-display text-xl font-semibold">{heading}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy}</p>
                    </section>
                  ))}
                </div>
                <div className="mt-8 border-l-2 border-primary bg-background/60 p-5 md:p-6">
                  <p className="text-sm font-semibold leading-7">{article.conclusion}</p>
                </div>
              </div>
            </motion.details>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div><p className="eyebrow">{english ? "NEXT STEP" : "URMĂTORUL PAS"}</p><h2 className="mt-3 max-w-xl font-display text-3xl font-bold md:text-5xl">{english ? "Questions about your website?" : "Ai întrebări despre website-ul tău?"}</h2><p className="mt-4 max-w-lg leading-7 text-muted-foreground">{english ? "Tell us where you are today and we'll recommend a direction that fits your goals." : "Spune-ne unde ești acum și îți recomandăm o direcție potrivită pentru obiectivele tale."}</p></div>
          <Link to="/" hash="contact"><Button className="h-12 rounded-xl bg-primary px-6 font-bold text-primary-foreground shadow-sm hover:bg-primary/90">{english ? "Request a free audit" : "Cere un audit gratuit"} <ArrowUpRight /></Button></Link>
        </div>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
