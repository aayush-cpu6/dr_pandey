"use client";

import { createElement, useEffect, useState } from "react";
import { BUSINESS, CONTACT } from "@/lib/constants";

const needs = [
  { id: "toothache", title: "Tooth pain", detail: "Toothache, sensitivity or discomfort while chewing.", treatment: "Toothache / dental examination" },
  { id: "missing", title: "Missing tooth", detail: "Explore options for replacing one or more missing teeth.", treatment: "Dental implant / tooth replacement" },
  { id: "alignment", title: "Teeth alignment", detail: "Crowding, spacing or concerns about your bite.", treatment: "Braces / aligner consultation" },
  { id: "gums", title: "Gum concerns", detail: "Bleeding gums, swelling or persistent bad breath.", treatment: "Gum health consultation" },
  { id: "child", title: "Child's dental care", detail: "A check-up or advice for your child's developing smile.", treatment: "Children's dental consultation" },
  { id: "checkup", title: "Routine check-up", detail: "A preventive visit, cleaning or general oral-health advice.", treatment: "Routine dental check-up" },
];

const treatments = [
  ["01", "General check-ups", "Routine examinations and preventive guidance for teeth and gums.", "https://cdn.mint.gg/owned-artifacts/c8e45a309eae98ce8acc1789e16b56696e5a71c58723106d1100ed0314c889fb", "Dental teeth model"],
  ["02", "Cleaning & polishing", "Professional removal of plaque and deposits where indicated.", "https://cdn.mint.gg/owned-artifacts/39369192f3ae6a52b1480e3e94d0b2d29e2d1970ec89ad5b96adcac581d61af3", "Human gums and teeth"],
  ["03", "Tooth-coloured fillings", "Restoring teeth affected by cavities or minor damage.", "https://cdn.mint.gg/owned-artifacts/6f0e55afc5029687449e14416bfd515ff051f5f3f214606b9054dee28831305a", "Dental filling cavity model"],
  ["04", "Root canal treatment", "Treatment for inflammation or infection inside a tooth.", "https://cdn.mint.gg/owned-artifacts/e594622fa442baff6830490833521034351207f8aa9d994ee86c280e6585dbfd", "Root canal tooth model"],
  ["05", "Crowns & bridges", "Options to restore damaged teeth or replace missing teeth.", "https://cdn.mint.gg/owned-artifacts/b8b6726782e4317bfa8220825b473a49fc86e74e1307e100c00973c7028df97d", "Dental crown model"],
  ["06", "Dental implants", "A fixed tooth-replacement option for suitable cases.", "https://cdn.mint.gg/owned-artifacts/06d1e13fd0ea9344dd06885cd45dcd185255774156fabf1d2d225a5e707f32f3", "Dental implant model"],
  ["07", "Braces & aligners", "Orthodontic options to improve tooth alignment and bite.", "https://cdn.mint.gg/owned-artifacts/e431e0d297a25e109e18dc0a077ff2461923ca941cbc15953022989ad07ebaaa", "Dental braces model"],
  ["08", "Gum treatment", "Assessment and care for gum inflammation and periodontal concerns.", "https://cdn.mint.gg/owned-artifacts/2f6fb35c1990ca10eec17cb7d61ee93d852cfd8221d5f9f57c5ca8e649efe959", "Gum disease model"],
  ["09", "Wisdom tooth care", "Assessment of impacted or troublesome wisdom teeth.", "https://cdn.mint.gg/owned-artifacts/a52a3468bb345e0656104da4a98ce1d1209680cf178d29d80902337630092730", "Human wisdom tooth"],
  ["10", "Children's dentistry", "Age-appropriate preventive and restorative dental care.", "https://cdn.mint.gg/owned-artifacts/c8e45a309eae98ce8acc1789e16b56696e5a71c58723106d1100ed0314c889fb", "Dental teeth model"],
  ["11", "Dentures", "Removable options for replacing several or all missing teeth.", "https://cdn.mint.gg/owned-artifacts/e51012a0aea5a1a3b25483d4a8d4ea78a557443274629eed880472e91362c7aa", "Removable partial denture"],
  ["12", "Smile enhancement", "Discuss cosmetic options based on oral health and suitability.", "https://cdn.mint.gg/owned-artifacts/e8d273d1ee4d95e49b60d2f962cb7c0e6ce100ea34f035493a4e0ccef0652cf8", "Clear teeth aligner"],
];

const faqs = [
  ["How often should I visit a dentist?", "Many people benefit from a routine dental check-up about every six months. Your dentist may suggest a different interval based on your oral health and risk factors."],
  ["Do I need an appointment before visiting?", "Contact the clinic before your visit to ask about availability and the best time to come in."],
  ["Can children visit for dental check-ups?", "Yes. Children can benefit from age-appropriate dental examinations and preventive advice. Contact the clinic to discuss your child's needs."],
  ["What should I do if I have a toothache?", "Arrange a dental assessment rather than relying on home remedies. Facial swelling, fever, difficulty swallowing or difficulty breathing needs urgent medical attention."],
  ["Are braces and aligners suitable for everyone?", "Not always. A dentist or orthodontist needs to assess your teeth, gums and bite before recommending an option."],
  ["How do I find the clinic?", "The hospital is in Uttam Nagar, West Delhi. Use the directions link on this website or call the clinic if you need help finding the entrance."],
];

export default function DentalCareHub() {
  useEffect(() => {
    if (document.querySelector('script[data-model-viewer="true"]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
    script.dataset.modelViewer = "true";
    document.head.appendChild(script);
  }, []);

  const [selectedNeed, setSelectedNeed] = useState("toothache");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selected = needs.find((item) => item.id === selectedNeed) ?? needs[0];
  const enquiry = `Hello, I would like to enquire at ${BUSINESS.name}. My concern is: ${selected.treatment}. Please let me know the next steps.`;

  return (
    <>
      <section id="help-me-choose" className="care-finder-section">
        <div className="section-wrap">
          <div className="care-section-heading">
            <p className="eyebrow text-terracotta">START WITH WHAT YOU NEED</p>
            <h2 className="display-font">How can we help you today?</h2>
            <p>Choose the concern closest to yours. We’ll help you find the right place to start a conversation with the clinic.</p>
          </div>
          <div className="care-finder-layout">
            <div className="care-need-grid">
              {needs.map((item) => (
                <button key={item.id} type="button" onClick={() => setSelectedNeed(item.id)} aria-pressed={selectedNeed === item.id} className={`care-need-card ${selectedNeed === item.id ? "is-selected" : ""}`}>
                  <span className="care-need-number">{String(needs.indexOf(item) + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                  <i aria-hidden="true">↗</i>
                </button>
              ))}
            </div>
            <aside className="care-finder-result">
              <span className="eyebrow">YOUR SELECTED CONCERN</span>
              <p className="care-result-title">{selected.title}</p>
              <p>{selected.detail}</p>
              <a href={CONTACT.whatsapp + "?text=" + encodeURIComponent(enquiry)} target="_blank" rel="noreferrer" className="cta-primary">Enquire on WhatsApp ↗</a>
              <small>This is a starting point, not a diagnosis. A dentist can advise after an examination.</small>
            </aside>
          </div>
        </div>
      </section>

      <section className="oral-health-feature">
        <div className="section-wrap oral-health-grid">
          <div className="oral-health-art" aria-hidden="true"><span>01</span><div className="oral-health-rings"><b>CARE</b><i>BEGINS</i><b>WITH</b><i>PREVENTION</i></div><small>ORAL HEALTH / EVERY DAY</small></div>
          <div className="oral-health-copy">
            <p className="eyebrow text-terracotta">A HEALTHIER SMILE, ONE HABIT AT A TIME</p>
            <h2 className="display-font">Know your oral health before a small concern becomes a bigger one.</h2>
            <p>Daily brushing, cleaning between teeth, a balanced diet and regular dental visits all play a role in maintaining oral health. If something changes, getting it checked early can help you understand your options.</p>
            <a href="#dental-insights" className="text-link">Explore dental care guides ↗</a>
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="care-trust-section">
        <div className="section-wrap">
          <div className="care-section-heading">
            <p className="eyebrow text-terracotta">PATIENT-FIRST DENTISTRY</p>
            <h2 className="display-font">Dental care built around you.</h2>
            <p>Good dental care starts with listening, a careful assessment and a clear explanation of available options.</p>
          </div>
          <div className="care-trust-grid">
            {[
              ["01", "Clear explanations", "Understand the condition, proposed treatment and alternatives before making a decision."],
              ["02", "Individual care", "Treatment recommendations should reflect your oral health, needs and clinical assessment."],
              ["03", "Prevention matters", "Practical advice can help you care for your teeth and gums between visits."],
              ["04", "A hygienic environment", "Ask the clinical team about instrument sterilisation and the precautions followed during your visit."],
            ].map(([number, title, detail]) => <article className="care-trust-card" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section id="treatments" className="care-treatments-section">
        <div className="section-wrap">
          <div className="care-section-heading care-heading-row">
            <div><p className="eyebrow text-terracotta">DENTAL SERVICES</p><h2 className="display-font">Care for every stage of your smile.</h2></div>
            <p>Explore common areas of dental care. The right treatment depends on an individual examination and diagnosis.</p>
          </div>
          <div className="care-treatment-grid">
            {treatments.map(([number, title, detail, model, modelName]) => <a className="care-treatment-card" href={CONTACT.whatsapp + "?text=" + encodeURIComponent("Hello, I would like to enquire about " + title + " at " + BUSINESS.name + ".")} target="_blank" rel="noreferrer" key={number}>
              <span className="care-treatment-number">{number}</span>
              <span className="care-treatment-visual" aria-hidden="true">
                {createElement("model-viewer", {
                  src: model,
                  alt: modelName,
                  "auto-rotate": true,
                  "auto-rotate-delay": "0",
                  "rotation-per-second": "14deg",
                  "interaction-prompt": "none",
                  "camera-controls": false,
                  "disable-zoom": true,
                  "loading": "lazy",
                  "reveal": "auto",
                  "shadow-intensity": "0.8",
                  "shadow-softness": "0.9",
                  "exposure": "1.08",
                  "tone-mapping": "aces",
                  "environment-image": "neutral",
                  "camera-orbit": "0deg 72deg 2.8m",
                  "field-of-view": "28deg",
                  style: { display: "block", width: "100%", height: "100%", background: "transparent", pointerEvents: "none", "--poster-color": "transparent" },
                })}
                <span className="care-treatment-visual-label">INTERACTIVE 3D STUDY</span>
              </span>
              <h3>{title}</h3><p>{detail}</p><i>Enquire ↗</i>
            </a>)}
          </div>
        </div>
      </section>

      <section id="dental-health" className="care-plans-section">
        <div className="section-wrap">
          <div className="care-section-heading"><p className="eyebrow text-terracotta">PREVENTIVE DENTAL CARE</p><h2 className="display-font">Make oral health part of your routine.</h2><p>Ask the clinic about a preventive-care schedule that suits your age, dental history and needs.</p></div>
          <div className="care-plan-grid">
            <article><span>01 / EVERYDAY</span><h3>Daily oral care</h3><ul><li>Brush twice daily with fluoride toothpaste.</li><li>Clean between teeth every day.</li><li>Limit frequent sugary snacks and drinks.</li></ul></article>
            <article><span>02 / ROUTINE</span><h3>Regular check-ups</h3><ul><li>Discuss a check-up interval with your dentist.</li><li>Ask about professional cleaning if needed.</li><li>Bring up sensitivity, bleeding or discomfort early.</li></ul></article>
            <article><span>03 / PERSONAL</span><h3>A care plan for you</h3><ul><li>Review your dental and medical history.</li><li>Understand treatment choices and costs.</li><li>Follow the after-care guidance you receive.</li></ul></article>
          </div>
        </div>
      </section>

      <section id="dental-insights" className="care-insights-section">
        <div className="section-wrap">
          <div className="care-section-heading"><p className="eyebrow text-terracotta">THE DENTAL NOTEBOOK</p><h2 className="display-font">Small reads. Healthier habits.</h2><p>General educational information to help you have more informed conversations about your oral health.</p></div>
          <div className="care-insights-grid">
            <article><span>GUIDE 01 · PREVENTION</span><h3>Why regular dental check-ups matter</h3><p>Some dental concerns develop without obvious symptoms. Routine visits can help identify changes and discuss preventive steps.</p></article>
            <article><span>GUIDE 02 · DAILY CARE</span><h3>Brushing without damaging your gums</h3><p>Use a soft-bristled brush, gentle pressure and small movements. Ask your dentist to demonstrate a technique suited to you.</p></article>
            <article><span>GUIDE 03 · CHILDREN</span><h3>Building healthy habits early</h3><p>Make brushing part of a child&apos;s daily routine and seek age-appropriate dental guidance as their teeth develop.</p></article>
          </div>
          <p className="care-disclaimer">These guides are for general education and do not replace professional diagnosis or personalised dental advice.</p>
        </div>
      </section>

      <section id="faqs" className="care-faq-section">
        <div className="section-wrap care-faq-layout">
          <div><p className="eyebrow text-terracotta">NEED TO KNOW</p><h2 className="display-font">Frequently asked questions.</h2><p>Still unsure? Call the hospital and speak with the team.</p><a href={CONTACT.call} className="cta-primary">Call the clinic ↗</a></div>
          <div className="care-faq-list">{faqs.map(([question, answer], index) => <article key={question} className="care-faq-item"><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><i>{openFaq === index ? "−" : "+"}</i></button>{openFaq === index && <p>{answer}</p>}</article>)}</div>
        </div>
      </section>
    </>
  );
}
