"use client";

import { COPY } from "@/lib/constants";
import { useLanguage } from "@/components/SiteShell";

export default function ClinicPlaceholders() {
  const { language } = useLanguage();
  const c = COPY[language];
  return (
    <section className="border-y border-hairline py-20 md:py-28">
      <div className="section-wrap grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow text-terracotta">Fig. 04 / Profile</p>
          <h2 className="display-font mt-4 text-5xl">{c.doctor}</h2>
          <figure className="mt-7 overflow-hidden border border-hairline bg-surface">
            <img
              src="/brand/dr-nandlal-pandey-recognition.webp"
              alt="Dr. Nandlal Pandey receiving a professional recognition trophy at the Dasana Foundation Summit 2026"
              className="aspect-[4/3] w-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-4 py-3 text-[10px] uppercase tracking-[.12em] text-muted-ink">
              Professional recognition · Dasana Foundation Summit 2026
            </figcaption>
          </figure>
          <div className="mt-5 border-l-2 border-terracotta pl-4">
            <p className="display-font text-3xl">Dr. Nandlal Pandey</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[.14em] text-terracotta">BDS · Dental Surgeon</p>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-ink">{c.doctorIntro}</p>
        </div>
        <div>
          <p className="eyebrow text-terracotta">Fig. 05 / Premises</p>
          <h2 className="display-font mt-4 text-5xl">{c.clinic}</h2>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {["{{CLINIC_PHOTO_1}}", "{{CLINIC_PHOTO_2}}"].map((label) => <div key={label} className="case-placeholder flex aspect-[4/3] items-end border border-dashed border-hairline p-3"><span className="annotation">{label}</span></div>)}
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-ink">{c.clinicIntro}</p>
        </div>
      </div>
    </section>
  );
}
