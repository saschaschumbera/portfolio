"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

const SITE = "https://glanzstueck-media.de";
// Reihenfolge wie t.<lang>.business.clients; Standbilder aus den Kundenvideos.
const stills = ["/glanzstueck/bleib24.jpg", "/glanzstueck/haircash-nx.jpg"];

export default function Business() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mounted = useIsMounted();
  const { lang } = useLang();
  const tx = t[lang].business;

  return (
    <section id="business" className="px-6 py-20 md:py-28" ref={ref}>
      <motion.div
        initial={mounted ? { opacity: 0, y: 24 } : false}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent)" }}>{tx.tag}</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-2" style={{ color: "var(--text-1)" }}>
            {tx.heading}
          </h2>
          <p className="font-display text-xl md:text-2xl mb-5" style={{ color: "var(--text-2)" }}>{tx.lead}</p>
          <p className="text-base md:text-[17px] leading-relaxed mb-8" style={{ color: "var(--text-2)" }}>{tx.text}</p>
          <a
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors hover:bg-[var(--accent-h)]"
            style={{ background: "var(--accent)", color: "#fff", boxShadow: "var(--shadow)" }}
          >
            <Clapperboard size={16} />
            {tx.cta}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
          {tx.clients.map((c, i) => (
            <a
              key={c.name}
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl overflow-hidden transition-transform hover:-translate-y-1"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
            >
              <Image src={stills[i]} alt={c.name} width={960} height={540} sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                     className="w-full aspect-video object-cover" />
              <div className="p-5">
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--sage)" }}>{tx.clientLabel}</p>
                <p className="font-display text-lg font-medium mb-1" style={{ color: "var(--text-1)" }}>{c.name}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{c.text}</p>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
