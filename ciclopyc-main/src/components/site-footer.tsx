import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";
import { siTiktok } from "simple-icons";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";
import salPictogram from "@/assets/sal-online-pictogram.png";
import solPictogram from "@/assets/sol-online-pictogram.png";
import { useLanguage } from "@/lib/language-context";

const EMAIL = "office.andrei.seo@gmail.com";
const socials = [
  { label: "Instagram", href: "https://www.instagram.com/ciclopyc/", icon: <Instagram className="size-4" /> },
  { label: "TikTok", href: "https://www.tiktok.com/@ciclopyc", icon: <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true"><path d={siTiktok.path} /></svg> },
  { label: "Email", href: `mailto:${EMAIL}`, icon: <Mail className="size-4" /> },
];

function openCookieSettings() {
  window.dispatchEvent(new Event("ciclopyc:cookie-settings"));
}

export function SiteFooter() {
  const { language } = useLanguage();
  const english = language === "en";
  return <footer className="site-footer border-t border-border px-5 py-9 md:px-8">
    <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <Link to="/" aria-label={english ? "CICLOPYC, home page" : "CICLOPYC, pagina principal"} className="inline-flex text-foreground transition-colors hover:text-primary">
          <BrandLogo className="footer-brand-logo" imageClassName="footer-brand-image" />
        </Link>
        <p className="mt-3 text-sm text-muted-foreground">{english ? "Nothing without God ☦︎" : "Nimic fără Dumnezeu ☦︎"}</p>
        <a href={`mailto:${EMAIL}`} className="mt-2 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground">{EMAIL}</a>
        <div className="mt-4 flex gap-2">
          {socials.map(({ label, href, icon }) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={label}>
            <Button variant="outline" size="icon" className="rounded-xl border-border bg-card hover:border-primary/50" aria-label={label}>{icon}</Button>
          </a>)}
        </div>
        <nav aria-label={english ? "Legal information" : "Informații legale"} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <Link to="/privacy" className="transition-colors hover:text-foreground">{english ? "Privacy" : "Confidențialitate"}</Link>
          <Link to="/terms" className="transition-colors hover:text-foreground">{english ? "Terms and conditions" : "Termeni și condiții"}</Link>
          <button type="button" onClick={openCookieSettings} className="transition-colors hover:text-foreground">{english ? "Cookie settings" : "Setări cookie-uri"}</button>
        </nav>
        <p className="mt-5 text-[11px] text-muted-foreground">© 2026 CICLOPYC STUDIO · {english ? "ALL RIGHTS RESERVED" : "TOATE DREPTURILE REZERVATE"}</p>
      </div>
      <div className="flex flex-wrap items-center gap-5 lg:justify-end">
        <a href="https://www.anpc.ro/sal/" target="_blank" rel="noopener noreferrer" className="flex h-12 items-center rounded-lg border border-border px--1 transition-transform hover:-translate-y-1 active:translate-y-0.5" aria-label={english ? "Open the official ANPC page about alternative dispute resolution" : "Deschide pagina oficială ANPC despre soluționarea alternativă a litigiilor"}>
          <img src={salPictogram} alt={english ? "Official ANPC alternative dispute resolution badge" : "Pictograma oficială ANPC S.A.L."} className="max-h-42 max-w-180 object-contain" />
         
        </a>
        <a href="https://www.anpc.ro/sol/" target="_blank" rel="noopener noreferrer" className="flex h-14 items-center  transition-transform hover:-translate-y-1 active:translate-y-0.5" aria-label={english ? "Open the official ANPC page about online dispute resolution" : "Deschide pagina oficială ANPC despre soluționarea online a litigiilor"}>
          <img src={solPictogram} alt={english ? "Official ANPC online dispute resolution badge" : "Pictograma oficială ANPC S.O.L."} className="max-h-full max-w-auto object-contain" />
        </a>
      </div>
    </div>
  </footer>;
}