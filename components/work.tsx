"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Sparkles, X } from "lucide-react";
import { useSampleDeck } from "@/components/use-sample-deck";
import { Artwork } from "@/components/artwork";
import { ElasticSurface, RoundButton } from "@/components/elastic-link";
import { HomePreview, SAMPLES } from "@/components/home-preview";

const number = (value: number) => String(value).padStart(2, "0");

export function Work() {
  const { active, select, swiped, trackProps } = useSampleDeck(SAMPLES.length);
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<(typeof SAMPLES)[number] | null>(null);
  useEffect(() => {
    if (preview) dialog.current?.showModal();
  }, [preview]);

  return (
    <section id="work" aria-labelledby="work-heading" aria-roledescription="carousel" className="work-section section-pad atlas-surface border-b border-stone-300/70">
      <div className="section-shell grid items-center gap-6 md:grid-cols-[.9fr_1.1fr] lg:grid-cols-[.82fr_1.38fr] lg:gap-12 xl:gap-16">
        <div>
          <h2 id="work-heading" className="heading-2 lg:text-[clamp(2.5rem,4.1vw,4.5rem)]">
            See the quality <span className="editorial">before you pay anything.</span>
          </h2>
          <p className="body-2 mt-6 max-w-[460px] text-stone-700">
            Browse four homepage concepts. We’ll build your own sample for free.
          </p>
          <p className="body-5 mt-3 max-w-[440px] text-stone-600">We quote setup and monthly care before you commit.</p>
          <div className="sample-controls mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-stone-300 pt-4 lg:mt-10">
            <div>
              <p aria-hidden="true" className="font-mono text-xl font-medium">{number(active + 1)} / {number(SAMPLES.length)}</p>
              <div className="-ml-3 flex">
                {SAMPLES.map((item, i) => (
                  <ElasticSurface key={item.name} className="sample-dot-target">
                    <button type="button" onClick={() => select(i)} aria-label={`Show sample ${i + 1}, ${item.name}`}
                      aria-current={i === active ? "true" : undefined} className="sample-dot" />
                  </ElasticSurface>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <RoundButton onClick={() => select(active - 1)} disabled={active === 0} aria-label="Previous sample"><ArrowLeft /></RoundButton>
              <RoundButton onClick={() => select(active + 1)} disabled={active === SAMPLES.length - 1} aria-label="Next sample"><ArrowRight /></RoundButton>
            </div>
          </div>
        </div>
        <div className="sample-track" {...trackProps}>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            Sample {active + 1} of {SAMPLES.length}, {SAMPLES[active].name}
          </span>
          {SAMPLES.map((item, index) => {
            const depth = (index - active + SAMPLES.length) % SAMPLES.length;
            return (
              <article key={item.name} data-depth={depth} inert={depth !== 0} className="paper-card sample-card relative p-5">
                <div className="sample-paper" aria-hidden="true" />
                <div className="sample-viewport relative">
                  <div className="sample-print" aria-hidden="true" />
                  <Artwork name={item.art} draggable={false} className="sample-illustration z-[1] h-full w-full object-contain" sizes="(max-width: 767px) min(86vw, 440px), (max-width: 1023px) 48vw, min(38vw, 560px)" alt={`${item.annotation} illustration for ${item.name}`} />
                  <div className="sample-notes">
                    <span className="sample-badge absolute left-4 top-4 z-10 rounded-full border border-stone-300 bg-white/85 px-3 py-1.5 text-sm font-medium"><i className="mr-2 inline-block h-2 w-2 rounded-full bg-brand-500"/>Concept</span>
                    <span className="absolute right-4 top-4 z-10 font-mono text-lg" aria-hidden="true">{number(index + 1)}</span>
                    <span className="sample-sparkle absolute right-[26%] top-[11%] z-[2] text-brand-500"><Sparkles className="h-5 w-5 lg:h-6 lg:w-6" /></span>
                    <span className="sample-note sample-note--left absolute left-[7%] top-[23%] z-[2] text-sm italic text-brand-950">{item.annotation}</span>
                    {item.art === "sariBoutique" && <span className="sample-note sample-note--right absolute right-[7%] top-[25%] z-[2] max-w-[34%] text-center text-sm italic text-brand-950">WhatsApp<br />Enquiries</span>}
                    {item.art === "sariBoutique" && <>
                      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible">
                        <path d="M 21 34 C 20 40, 23 44, 29 47 M 80 39 C 81 44, 78 47, 73 49 M 23 75 C 20 80, 18 83, 16 87 M 77 75 C 80 79, 82 83, 84 87" fill="none" stroke="#14213a" strokeOpacity=".72" strokeWidth=".42" />
                      </svg>
                      <span className="sample-note absolute bottom-[8%] left-[8%] z-[3] max-w-[25%] text-center text-sm italic leading-tight text-brand-950">Responsive<br />Gallery</span>
                      <span className="sample-note absolute bottom-[8%] right-[8%] z-[3] text-sm italic text-brand-950">Shop by look</span>
                    </>}
                    {item.art === "filmProduction" && <span className="sample-note absolute bottom-[15%] right-[12%] z-[2] text-sm italic text-brand-950">Bhubaneswar</span>}
                  </div>
                </div>
                <div className="sample-caption flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-5">
                  <div className="min-w-0">
                    <h3 className="heading-5">{item.name}</h3>
                    <p className="body-5 mt-1 text-stone-600">{item.type}</p>
                  </div>
                  <ElasticSurface>
                    <button type="button" className="ink-button sample-inspect-button" aria-haspopup="dialog"
                      onClick={(event) => { if (!swiped.current || !event.detail) setPreview(item); }}>
                      Inspect Sample <Maximize2 aria-hidden="true" className="size-4" />
                    </button>
                  </ElasticSurface>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {preview && (
        <dialog ref={dialog} aria-labelledby="preview-title" className="sample-dialog"
          onClose={() => setPreview(null)}
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          <div className="flex items-center justify-between gap-3 px-5 py-3">
            <h3 id="preview-title" className="font-semibold">{preview.name} <span className="block font-normal text-stone-600 sm:inline">{preview.kind}</span></h3>
            <RoundButton aria-label="Close preview" onClick={() => dialog.current?.close()}><X /></RoundButton>
          </div>
          <div className="sample-expanded"><HomePreview sample={preview} /></div>
        </dialog>
      )}
    </section>
  );
}
