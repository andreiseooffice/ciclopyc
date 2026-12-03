
import { SiteFooter } from "@/components/site-footer";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useLanguage } from "@/lib/language-context";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Politica de confidențialitate — CICLOPYC" },
      { name: "description", content: "Datele colectate prin formular, serviciile care le procesează și opțiunile de confidențialitate CICLOPYC." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  const { language } = useLanguage();
  const english = language === "en";

  useEffect(() => {
    document.title = english ? "Privacy policy — CICLOPYC" : "Politica de confidențialitate — CICLOPYC";
  }, [english]);

  if (english) {
    const sections = [
      ["1. What data we process and why", "CICLOPYC is the brand under which digital services are presented. The data controller is Grigoraș Andrei, who can be contacted at office.andrei.seo@gmail.com."],
      ["2. What data we collect", "The form requires your name (up to 100 characters), phone number (up to 30 characters) and a budget range: €300–€500, €500–€700, €700–€1,000 or over €1,000. Your current website address is optional and limited to 255 characters. The form does not request an email address or free-text message. A hidden technical field is used for spam prevention; if completed, the request is rejected and not sent."],
      ["3. Purpose of processing", "Form data is used to assess your enquiry, review the website you provide and contact you at the supplied phone number about the requested services. We do not use this data for profiling or advertising."],
      ["4. Legal basis", "We process data to respond to your enquiry and, where applicable, to take pre-contractual steps at your request. Data that must be retained by law may be kept for the legally required period."],
      ["5. Storage and recipients", "When submitted, your name, phone number, website URL and budget are sent over a secure connection to Web3Forms, the form delivery service, and then to the controller's Gmail address. Web3Forms and Google may process this data and technical metadata needed to deliver submissions and prevent abuse, under their own policies. The website is currently hosted on Render; the infrastructure may change. The hosting provider processes ordinary connection data such as IP address, request date and time, and browser information in operational and security logs. In the Lovable preview, when reporting is available, runtime errors may send Lovable the error message, page path and stack trace for diagnosis. This is not collected through the form or on every visit. Personal data is not sold. Links to phone, email, WhatsApp and social networks open external services; data shared there is processed by those providers, not through this website's form."],
      ["6. Retention period", "Enquiries that do not result in a collaboration are ordinarily kept for no more than three months and then deleted, unless retention is required to meet legal obligations or resolve claims. If a collaboration begins, some data may be retained for the period required by law."],
      ["7. Your rights", "Subject to applicable law, you may request access to your data, rectification, erasure or restriction of processing, and may exercise your right to object where applicable. Requests can be sent to office.andrei.seo@gmail.com. You also have the right to lodge a complaint with the competent data protection authority."],
      ["8. Cookies and local storage", "The privacy banner stores your choices for essential, preference, analytics and marketing categories in your browser's localStorage, together with the date saved. The choice expires after 180 days. The banner does not create cookies. The website currently loads no traffic analytics or advertising services, even if an optional category is selected."],
      ["9. Updates", "This policy may be updated when the website, services or data processing practices change. The current version will be published on this page."],
    ];

    return <>
      <main className="min-h-screen bg-background text-foreground">
        <section className="section-shell max-w-5xl pt-28">
          <Link to="/"><Button variant="outline" className="mb-8 -ml-3 rounded-xl text-xs"><Home /> Home</Button></Link>
          <p className="eyebrow">LEGAL INFORMATION</p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">Privacy policy</h1>
          <p className="mt-5 text-sm text-muted-foreground">Last updated: 12 November 2026</p>
          <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
            {sections.map(([title, copy]) => <section key={title}><h2 className="font-display text-2xl font-semibold text-foreground">{title}</h2><p className="mt-3">{copy}</p></section>)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>;
  }

  return <>
    <main className="min-h-screen bg-background text-foreground">
      <section className="section-shell max-w-5xl pt-28">
        <Link to="/">
          <Button variant="outline" className="mb-8 -ml-3 rounded-xl text-xs"><Home /> Acasă</Button>
        </Link>
        <p className="eyebrow">INFORMAȚII LEGALE</p>
        <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">Politica de confidențialitate</h1>
        <p className="mt-5 text-sm text-muted-foreground">Ultima actualizare: 12 noiembrie 2026</p>
       

        <div className="mt-10 space-y-10 text-sm leading-7 text-muted-foreground">
          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">1. Ce date prelucrăm și de ce</h2>
            <p className="mt-3">CICLOPYC este brandul sub care sunt prezentate servicii digitale. Operatorul datelor personale este Grigoraș Andrei, care poate fi contactat la office.andrei.seo@gmail.com.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">2. Ce date colectăm</h2>
            <p className="mt-3">Formularul colectează obligatoriu numele (maximum 100 de caractere), numărul de telefon (maximum 30 de caractere) și un interval de buget: 300€ — 500€, 500€ — 700€, 700€ — 1.000€ sau peste 1.000€. Adresa website-ului actual este opțională și are o limită de 255 de caractere. Formularul nu cere o adresă de e-mail și nu include un câmp pentru mesaj liber. Un câmp tehnic ascuns este folosit doar ca măsură anti-spam; dacă este completat, solicitarea este respinsă și nu este trimisă.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">3. Scopul prelucrării</h2>
            <p className="mt-3">Datele din formular sunt folosite pentru a evalua solicitarea, a analiza website-ul indicat și a contacta persoana la numărul furnizat în legătură cu serviciile cerute. Nu folosim aceste date pentru profilare sau publicitate.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">4. Temeiul prelucrării</h2>
            <p className="mt-3">Datele sunt prelucrate pentru a răspunde solicitării și, după caz, pentru demersuri precontractuale la cererea persoanei vizate. Datele a căror păstrare este impusă de lege pot fi păstrate pe durata obligatorie.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">5. Stocarea și destinatarii datelor</h2>
            <p className="mt-3">La trimitere, numele, telefonul, URL-ul completat și bugetul sunt transmise prin conexiune securizată către Web3Forms, serviciul folosit pentru livrarea formularelor, apoi sunt trimise la adresa de e-mail a operatorului, găzduită de Gmail. Web3Forms și Google pot prelucra aceste date și metadate tehnice necesare transmiterii și prevenirii abuzurilor, conform propriilor politici.

Site-ul este găzduit momentan pe Render, iar infrastructura se poate modifica ulterior. Furnizorul de găzduire procesează date tehnice obișnuite ale conexiunii, precum adresa IP, data și ora solicitării și informații despre browser, în jurnalele operaționale și de securitate. În previzualizarea Lovable, când mecanismul de raportare este disponibil, erorile runtime pot transmite către Lovable mesajul erorii, calea paginii și stack-ul, pentru diagnostic; acestea nu sunt colectate prin formular și nu sunt trimise la fiecare vizită. Datele personale nu sunt vândute. Linkurile către telefon, e-mail, WhatsApp și rețele sociale deschid servicii externe; datele comunicate prin acestea sunt prelucrate de furnizorii respectivi, nu prin formularul site-ului.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">6. Perioada de păstrare</h2>
            <p className="mt-3">Solicitările care nu duc la o colaborare sunt păstrate, în mod obișnuit, cel mult 3 luni, după care sunt șterse, cu excepția cazurilor în care păstrarea este necesară pentru respectarea obligațiilor legale sau soluționarea unor pretenții.

Dacă se încheie o colaborare, anumite date pot fi păstrate pentru perioada impusă de lege.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">7. Drepturile persoanelor vizate</h2>
            <p className="mt-3">În condițiile legislației aplicabile, persoanele vizate pot solicita accesul la date, rectificarea, ștergerea sau restricționarea prelucrării și pot exercita dreptul de opoziție, atunci când este aplicabil.

Solicitările pot fi transmise la office.andrei.seo@gmail.com. Există, de asemenea, dreptul de a depune o plângere la autoritatea competentă pentru protecția datelor.

</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">8. Cookie-uri și stocare locală</h2>
            <p className="mt-3">Bannerul de confidențialitate salvează în memoria locală a browserului (localStorage) opțiunile pentru categorii strict necesare, preferințe, analiză și marketing, împreună cu data salvării. Alegerea expiră după 180 de zile. Componenta bannerului nu creează cookie-uri. În prezent site-ul nu încarcă servicii de analiză a traficului sau de publicitate, chiar dacă o categorie opțională este selectată.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-foreground">9. Actualizări</h2>
            <p className="mt-3">Politica poate fi actualizată atunci când se modifică site-ul, serviciile sau modul de prelucrare a datelor. Versiunea actuală va fi publicată pe această pagină.</p>
          </section>

        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}