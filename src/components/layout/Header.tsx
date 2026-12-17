"use client";

import { BUSINESS, CONTACT } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function Header() {
  const { language, setLanguage } = useLanguage();
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-enamel/95 backdrop-blur-sm">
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

      <div className="border-t border-hairline bg-[#f7f3ef]">
        <div className="section-wrap py-3 sm:py-4">
          <p className="eyebrow mb-3 text-muted-ink">Clinic credentials & patient rating</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
            <a href={CONTACT.googleListing} target="_blank" rel="noreferrer" className="group rounded-sm border border-[#e7dcd4] bg-white/70 p-3 transition hover:border-terracotta/60 hover:bg-white sm:border-y-0 sm:border-l-0 sm:border-r sm:border-[#e7dcd4] sm:px-5 sm:py-2">
              <span className="display-font text-2xl leading-none sm:text-3xl">5.0 <span className="text-terracotta">★</span></span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.16em] text-muted-ink">Google rating</span>
              <span className="mt-1 block text-[10px] text-muted-ink">{BUSINESS.reviews} reviews · View listing ↗</span>
            </a>
            {BUSINESS.credentials.map((item) => {
              const [name, ...detail] = item.split(" ");
              return (
                <div key={item} className="rounded-sm border border-[#e7dcd4] bg-white/70 p-3 sm:rounded-none sm:border-y-0 sm:border-r sm:border-[#e7dcd4] sm:px-5 sm:py-2">
                  <span className="display-font text-2xl leading-none sm:text-3xl">{name}</span>
                  <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.16em] text-muted-ink">{detail.join(" ")}</span>
                  <span className="mt-1 block text-[10px] font-medium text-terracotta">Clinic credential</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
