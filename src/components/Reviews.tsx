"use client";

const videos = [
  {
    src: "/videos/patient-story-1.mp4",
    title: "Patient experience",
    description: "A patient shares their experience and smile transformation.",
    duration: "Video 01",
  },
  {
    src: "/videos/patient-story-2.mp4",
    title: "Treatment journey",
    description: "A patient story featuring a dental treatment journey.",
    duration: "Video 02",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="border-y border-hairline bg-[#F7F9F6] py-20 md:py-28">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-terracotta">Patient stories · Video reviews</p>
            <h2 className="mt-4 text-5xl font-semibold tracking-tight text-[#1E2C25] sm:text-6xl">Hear it from our patients.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-ink">
            Real patient experiences from Dr. Pandey&apos;s Dental Hospital. Watch their stories and treatment journeys.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {videos.map((video) => (
            <article key={video.src} className="overflow-hidden border border-hairline bg-white">
              <div className="relative aspect-[9/16] max-h-[620px] bg-[#17251F]">
                <video
                  className="h-full w-full object-contain"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-terracotta">{video.duration}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#1E2C25]">{video.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-ink">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[10px] leading-5 text-muted-ink">
          Patient videos are shared for informational purposes. Individual treatment experiences and results may vary.
        </p>
      </div>
    </section>
  );
}
