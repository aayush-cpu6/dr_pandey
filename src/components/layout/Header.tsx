"use client";

import { BUSINESS, CONTACT } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

const tickerItems = [
  "NABH Accredited",
  "CGHS Empanelled",
  "DGEHS Empanelled",
  `5.0 Google Rating · ${BUSINESS.reviews} reviews`,
  BUSINESS.hours,
];

export default function Header() {
  const { language, setLanguage } = useLanguage();
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-white/95 backdrop-blur-sm">
      <div className="section-wrap flex min-h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 flex-col" aria-label={`${BUSINESS.name} home`}>
          <span className="display-font text-[21px] leading-none tracking-tight sm:text-2xl">Dr. Pandey&apos;s</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-muted-ink">Dental Hospital</span>
        </a>
        <nav className="flex items-center gap-3 sm:gap-6" aria-label="Main navigation">
          <a className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-ink transition hover:text-ink md:inline" href="#treatments">Treatments</a>
          <a className="hidden text-[10px] font-semibold uppercase tracking-widest text-muted-ink transition hover:text-ink md:inline" href="#visit">Visit</a>
          <div className="flex items-center gap-1 text-xs" role="group" aria-label="Choose language">
            <button onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={`px-1.5 py-2 ${language === "en" ? "font-bold text-ink" : "text-muted-ink"}`}>EN</button>
            <span className="text-hairline">/</span>
            <button onClick={() => setLanguage("hi")} aria-pressed={language === "hi"} className={`hindi-font px-1.5 py-2 ${language === "hi" ? "font-bold text-ink" : "text-muted-ink"}`}>हिंदी</button>
          </div>
          <a href={CONTACT.call} className="cta-primary min-h-10 px-4" aria-label={`Call ${BUSINESS.name}`}>Call <span className="hidden sm:inline">clinic</span></a>
        </nav>
      </div>

      <div className="clinic-ticker" aria-label="Clinic highlights">
        <div className="clinic-ticker-track">
          {[0, 1].map((copy) => (
            <div className="clinic-ticker-group" key={copy} aria-hidden={copy === 1}>
              {tickerItems.map((item) => (
                <span className="clinic-ticker-item" key={item}>
                  {item}<i aria-hidden="true">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="clinic-proof">
        <div className="section-wrap clinic-proof-inner">
          <p className="eyebrow clinic-proof-heading">Clinic information</p>
          <div className="clinic-proof-grid">
            <a href={CONTACT.googleListing} target="_blank" rel="noreferrer" className="clinic-proof-original clinic-proof-rating">
              <span className="clinic-proof-value">5.0 <b>★</b></span>
              <span className="clinic-proof-label">Google rating</span>
              <span className="clinic-proof-detail">{BUSINESS.reviews} reviews</span>
              <span className="clinic-proof-link">View Google listing ↗</span>
            </a>
            {BUSINESS.credentials.map((item) => {
              const [name, ...detail] = item.split(" ");
              return (
                <div key={item} className="clinic-proof-original">
                  <span className="clinic-proof-value">{name}</span>
                  <span className="clinic-proof-label">{detail.join(" ")}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
