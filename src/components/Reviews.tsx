"use client";

import { useRef } from "react";

const videos = [
  {
    src: "/videos/patient-story-1.mp4",
    title: "Patient experience",
    description: "A patient shares their experience at Dr. Pandey&apos;s Dental Hospital.",
    label: "PATIENT STORY 01",
  },
  {
    src: "/videos/patient-story-2.mp4",
    title: "Treatment journey",
    description: "A patient story from their dental care journey.",
    label: "PATIENT STORY 02",
  },
];

export default function Reviews() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => {
    if (!rail.current) return;
    rail.current.scrollBy({ left: direction * Math.min(rail.current.clientWidth * 0.78, 620), behavior: "smooth" });
  };

  return (
    <section id="reviews" className="reviews-gallery">
      <div className="section-wrap">
        <div className="reviews-gallery-head">
          <div>
            <p className="eyebrow text-terracotta">Patient stories · Video reviews</p>
            <h2 className="reviews-gallery-title">Real voices. Real experiences.</h2>
            <p className="reviews-gallery-intro">Get to know the experiences patients have shared with Dr. Pandey&apos;s Dental Hospital.</p>
          </div>
          <div className="reviews-gallery-controls" aria-label="Review gallery controls">
            <button type="button" onClick={() => move(-1)} aria-label="Scroll reviews left">←</button>
            <button type="button" onClick={() => move(1)} aria-label="Scroll reviews right">→</button>
          </div>
        </div>

        <div className="reviews-gallery-rail" ref={rail}>
          {videos.map((video, index) => (
            <article className="reviews-gallery-card" key={video.src}>
              <div className="reviews-gallery-media">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
                <span className="reviews-gallery-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="reviews-gallery-card-copy">
                <p className="reviews-gallery-label">{video.label}</p>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="reviews-gallery-foot">
          <span>DR. PANDEY&apos;S DENTAL HOSPITAL</span>
          <span>INDIVIDUAL EXPERIENCES MAY VARY</span>
        </div>
      </div>
    </section>
  );
}
