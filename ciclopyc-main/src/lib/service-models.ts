import websiteImage from "@/assets/unsplash-studio-workspace.jpg";
import storeImage from "@/assets/unsplash-commerce-checkout.jpg";
import automationImage from "@/assets/unsplash-team-automation.jpg";
import websiteDetailImage from "@/assets/unsplash-website-editorial.jpg";
import automationDetailImage from "@/assets/unsplash-agency-investment.jpg";
import appImage from "@/assets/portfolio-saas.jpg";
import appDetailImage from "@/assets/portfolio-fintech.jpg";

const website = {
  image: websiteImage,
  detailImage: websiteDetailImage,
  ro: {
    name: "Site Web",
    category: "WEBSITE",
    summary: "Un site clar și rapid, construit să transforme vizitele în cereri, programări și clienți.",
    imageAlt: "Spațiu de lucru pentru proiectarea unui website",
    detailImageAlt: "Interfață de lucru pentru dezvoltarea unui website",
    audience: "Afaceri care vor să fie găsite și alese mai ușor.",
    features: [
      "Mesaj și structură orientate spre acțiune",
      "Design personalizat, pregătit pentru mobil",
      "Formular, apel sau programare la un click",
    ],
    steps: [
      { title: "Clarificăm oferta", detail: "Stabilim ce vinzi și ce trebuie să facă vizitatorul." },
      { title: "Construim experiența", detail: "Design, conținut și funcții într-un singur flux." },
      { title: "Testăm și lansăm", detail: "Verificăm site-ul pe mobil și desktop, apoi îl publicăm." },
    ],
    ctaTitle: "Pregătit pentru un site care vinde?",
    ctaDescription: "Spune-ne ce vrei să obții. Îți răspundem cu pașii și o ofertă clară.",
  },
  en: {
    name: "Website",
    category: "WEBSITE",
    summary: "A clear, fast website built to turn visits into enquiries, bookings and customers.",
    imageAlt: "Workspace for website design",
    detailImageAlt: "Website development interface",
    audience: "Businesses ready to be found and chosen more easily.",
    features: [
      "Action-focused message and structure",
      "Custom design, ready for mobile",
      "One-click contact, calls or bookings",
    ],
    steps: [
      { title: "Clarify the offer", detail: "Define what you sell and what visitors should do." },
      { title: "Build the experience", detail: "Design, content and features in one clear journey." },
      { title: "Test and launch", detail: "Check mobile and desktop, then publish your site." },
    ],
    ctaTitle: "Ready for a website that sells?",
    ctaDescription: "Tell us what you want to achieve. We’ll reply with clear next steps and a proposal.",
  },
};

const onlineStore = {
  image: storeImage,
  detailImage: storeImage,
  ro: {
    name: "Magazin online",
    category: "COMERȚ ONLINE",
    summary: "Un magazin ușor de folosit, de la catalog și plată până la livrare și administrarea comenzilor.",
    imageAlt: "Produs prezentat pentru un magazin online",
    detailImageAlt: "Fotografie de produs pentru un magazin online",
    audience: "Branduri care vor să vândă online fără comenzi gestionate manual.",
    features: [
      "Produse ușor de găsit și comparat",
      "Checkout simplu, optimizat pentru mobil",
      "Plăți și livrare configurate pentru fluxul tău",
    ],
    steps: [
      { title: "Organizăm catalogul", detail: "Stabilim produsele, variantele și regulile de vânzare." },
      { title: "Configurăm magazinul", detail: "Conectăm plățile, livrarea și notificările agreate." },
      { title: "Testăm o comandă", detail: "Verificăm întregul flux înainte de lansare." },
    ],
    ctaTitle: "Hai să-ți punem produsele la vânzare.",
    ctaDescription: "Trimite-ne catalogul și obiectivul tău. Primești o ofertă potrivită pentru magazinul tău.",
  },
  en: {
    name: "Online store",
    category: "E-COMMERCE",
    summary: "An easy-to-use store, from product catalogue and payment to delivery and order management.",
    imageAlt: "Product presented for an online store",
    detailImageAlt: "Product photography for an online store",
    audience: "Brands ready to sell online without managing every order by hand.",
    features: [
      "Products that are easy to find and compare",
      "Simple, mobile-friendly checkout",
      "Payments and delivery set up for your workflow",
    ],
    steps: [
      { title: "Organise the catalogue", detail: "Set up products, options and sales rules." },
      { title: "Configure the store", detail: "Connect agreed payments, delivery and notifications." },
      { title: "Test an order", detail: "Check the full buying journey before launch." },
    ],
    ctaTitle: "Let’s get your products selling.",
    ctaDescription: "Share your catalogue and goals. We’ll propose the right setup for your store.",
  },
};

const aiImplementation = {
  image: automationImage,
  detailImage: automationDetailImage,
  ro: {
    name: "Implementare AI",
    category: "AI & AUTOMATIZARE",
    summary: "Automatizăm pașii repetați, cu AI acolo unde ajută și control uman unde contează.",
    imageAlt: "Echipă care analizează un proces de lucru",
    detailImageAlt: "Echipă care planifică un proces digital",
    audience: "Echipe care pierd timp cu sarcini repetitive și procese manuale.",
    features: [
      "Automatizări pornite de la un proces real",
      "Conectarea aplicațiilor pe care le folosești",
      "Testare și intervenție umană la nevoie",
    ],
    steps: [
      { title: "Alegem procesul", detail: "Identificăm pașii care consumă timp și pot fi simplificați." },
      { title: "Conectăm instrumentele", detail: "Configurăm automatizarea și regulile de control." },
      { title: "Testăm și predăm", detail: "Verificăm scenariile și arătăm echipei cum o folosește." },
    ],
    ctaTitle: "Automatizează ce te ține pe loc.",
    ctaDescription: "Descrie-ne un proces care te încetinește. Îți propunem o soluție practică, nu AI de dragul AI-ului.",
  },
  en: {
    name: "AI implementation",
    category: "AI & AUTOMATION",
    summary: "Automate repetitive work with AI where it helps and human oversight where it matters.",
    imageAlt: "Team reviewing a work process",
    detailImageAlt: "Team planning a digital workflow",
    audience: "Teams losing time to repetitive tasks and manual processes.",
    features: [
      "Automation built around a real workflow",
      "Connections to the apps you already use",
      "Testing and human oversight when needed",
    ],
    steps: [
      { title: "Choose the workflow", detail: "Find the repetitive steps that are worth simplifying." },
      { title: "Connect the tools", detail: "Set up the automation and its control rules." },
      { title: "Test and hand over", detail: "Check the scenarios and show your team how to use it." },
    ],
    ctaTitle: "Automate what’s slowing you down.",
    ctaDescription: "Tell us about a process that gets in your way. We’ll suggest a practical solution, not AI for its own sake.",
  },
};

const webApplication = {
  image: appImage,
  detailImage: appDetailImage,
  ro: {
    name: "Aplicație web",
    category: "APLICAȚII WEB",
    summary: "O aplicație pe măsura afacerii tale: portaluri, dashboard-uri și instrumente digitale într-un singur loc.",
    imageAlt: "Interfață pentru o aplicație web",
    detailImageAlt: "Dashboard pentru un produs digital",
    audience: "Afaceri care au depășit foile de calcul și au nevoie de un instrument propriu.",
    features: [
      "Funcții croite pe fluxul tău",
      "Experiență intuitivă pe mobil și desktop",
      "Date și procese într-un singur loc",
    ],
    steps: [
      { title: "Definim ce trebuie să facă", detail: "Punem funcțiile esențiale și utilizatorii pe primul loc." },
      { title: "Construim produsul", detail: "Dezvoltăm interfața, funcțiile și fluxurile agreate." },
      { title: "Lansăm și rafinăm", detail: "Testăm cu utilizatorii și pregătim produsul pentru creștere." },
    ],
    ctaTitle: "Ai o idee pentru o aplicație? Hai s-o facem utilă.",
    ctaDescription: "Povestește-ne problema pe care vrei s-o rezolvi. Începem cu versiunea potrivită, nu cu funcții în plus.",
  },
  en: {
    name: "Web application",
    category: "WEB APPS",
    summary: "A product built around your business: portals, dashboards and digital tools in one place.",
    imageAlt: "Interface for a web application",
    detailImageAlt: "Dashboard for a digital product",
    audience: "Businesses that have outgrown spreadsheets and need a tool of their own.",
    features: [
      "Features shaped around your workflow",
      "An intuitive mobile and desktop experience",
      "Data and processes in one place",
    ],
    steps: [
      { title: "Define what it needs to do", detail: "Start with essential features and the people using them." },
      { title: "Build the product", detail: "Develop the interface, features and agreed workflows." },
      { title: "Launch and refine", detail: "Test with users and prepare the product to grow." },
    ],
    ctaTitle: "Have an app idea? Let’s make it useful.",
    ctaDescription: "Tell us what problem you want to solve. We’ll start with the right version, not extra features.",
  },
};

export const serviceModels = [
  { slug: "website", ...website },
  { slug: "magazin-online", ...onlineStore },
  { slug: "implementare-ai", ...aiImplementation },
  { slug: "aplicatie-web", ...webApplication },
] as const;

export type ServiceModel = (typeof serviceModels)[number];
export type ServiceSlug = ServiceModel["slug"];
