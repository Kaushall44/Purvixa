"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { Artwork } from "@/components/artwork";
import { ElasticSurface } from "@/components/elastic-link";
import styles from "./home-preview.module.css";

export const SAMPLES = [
  {
    name: "Nishat’s Boutique", type: "Boutique & ethnic wear · Ranchi", kind: "Homepage concept", art: "sariBoutique",
    annotation: "Handcrafted", brand: "Nishat’s", location: "Ranchi", title: "Six yards", emphasis: "of grace.",
    intro: "Discover saris for everyday rituals and wedding celebrations.",
    heading: "The collection",
    items: [
      ["Everyday cotton", "Light cotton drapes for warm afternoons, with a contrast border and matching blouse fabric."],
      ["Festive silk", "Rich jewel tones and woven gold borders for evenings with family."],
      ["Bridal edit", "Deep reds and intricate embroidery, paired with a hand-finished veil."],
    ],
  },
  {
    name: "Signature 24 Productions", type: "Film & media", kind: "Redesign concept", art: "filmProduction",
    annotation: "Film & media", brand: "Signature 24", location: "Film production", title: "Life in", emphasis: "24 frames.",
    intro: "Independent films, documentaries and campaigns from Odisha.",
    heading: "Selected work",
    items: [
      ["Short films", "A night train. Two strangers. One last chance to go home. A short drama set on the east coast."],
      ["Documentary", "Meet the boat builders who keep the fishing communities of Chilika moving."],
      ["Commercials", "A textile campaign that follows a single thread from the loom to a finished sari."],
    ],
  },
  {
    name: "Golden Threadz", type: "Boutique · Bhubaneswar", kind: "Homepage concept", art: "goldenThreadz",
    annotation: "Made by hand", brand: "Golden Threadz", location: "Bhubaneswar", title: "Woven", emphasis: "by hand.",
    intro: "Small collections of handwoven fabrics and made-to-measure pieces.",
    heading: "The atelier",
    items: [
      ["Handlooms", "Explore handwoven cottons and silks, from fine stripes to traditional ikat."],
      ["Embroidery", "Choose a motif, thread colour and placement to personalise your piece."],
      ["Tailoring", "Bring a sketch or a favourite garment to a fitting. We’ll help you choose the fabric and cut."],
    ],
  },
  {
    name: "Skivas Artistry Tattoo", type: "Tattoo studio · Bhubaneswar", kind: "Homepage concept", art: "tattooStudio",
    annotation: "Studio work", brand: "Skivas Artistry", location: "Bhubaneswar", title: "Your story", emphasis: "in ink.",
    intro: "Custom tattoos drawn around your ideas, from fine lines to bold blackwork.",
    heading: "Studio styles",
    items: [
      ["Fine line", "Delicate outlines and small details, drawn to follow the shape of your wrist, arm or shoulder."],
      ["Botanical", "Leaves, flowers and vines built around a favourite plant or a meaningful place."],
      ["Blackwork", "Bold shapes and negative space, designed for strong contrast from a distance."],
    ],
  },
] as const;

export function HomePreview({ sample }: { sample: (typeof SAMPLES)[number] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className={`${styles.page} ${styles[sample.art]}`}>
      <div className={styles.masthead}>
        <strong>{sample.brand}</strong>
        <span>{sample.location}</span>
      </div>
      <div className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.title}>{sample.title}<br /><em>{sample.emphasis}</em></p>
          <p className={styles.intro}>{sample.intro}</p>
        </div>
        <Artwork name={sample.art} alt="" draggable={false} className={styles.image}
          sizes="(max-width: 640px) 80vw, min(54vw, 600px)" />
      </div>
      <div className={styles.collection}>
        <p>{sample.heading} <ArrowDownRight aria-hidden="true" /></p>
        <div className={styles.items}>
          {sample.items.map(([title], i) => (
            <ElasticSurface key={title}>
              <button type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{title}</button>
            </ElasticSurface>
          ))}
        </div>
        <p aria-live="polite" className={styles.detail}>{sample.items[selected][1]}</p>
      </div>
    </div>
  );
}
