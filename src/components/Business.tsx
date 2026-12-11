"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

const stills = ["/glanzstueck/bleib24.jpg", "/glanzstueck/haircash-nx.jpg"];

export default function Business() {
  const { lang } = useLang();
  const tx = t[lang].business;

  return (
    <section id="business" className="media-section work-rule">
      <div className="work-shell media-grid">
        <div>
          <p className="work-kicker">{lang === "de" ? "Kundenprojekte" : "Client work"}</p>
          <h2 className="font-display">{tx.heading}</h2>
          <p>{tx.lead}</p>
          <a className="work-action" href="https://glanzstueck-media.de">{tx.cta}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="media-clients">
          {tx.clients.map(({ name, text }, i) => (
            <figure key={name}>
              <Image src={stills[i]} alt="" width={960} height={540} sizes="(min-width: 1024px) 320px, 45vw" />
              <figcaption><strong>{name}</strong><span>{text}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
