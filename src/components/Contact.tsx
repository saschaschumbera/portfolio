"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

const links = [
  { href: "https://github.com/saschaschumbera", label: "GitHub" },
  { href: "https://www.linkedin.com/in/sascha-schumbera/", label: "LinkedIn" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mounted = useIsMounted();
  const { lang } = useLang();
  const tx = t[lang].contact;

  return (
    <section id="contact" className="px-6 py-20 md:py-28" ref={ref}>
      <motion.div
        initial={mounted ? { opacity: 0, y: 24 } : false}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto rounded-[2rem] px-6 py-12 sm:px-12 md:py-16 text-center overflow-hidden"
        style={{ background: "var(--accent-soft)" }}
      >
        <div aria-hidden="true" className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl" style={{ background: "var(--glow-2)" }} />
        <p className="relative text-4xl mb-4" aria-hidden="true">☕</p>
        <p className="relative text-sm font-semibold mb-3" style={{ color: "var(--accent)" }}>{tx.tag}</p>
        <h2 className="relative font-display text-3xl md:text-5xl font-medium tracking-tight mb-5" style={{ color: "var(--text-1)" }}>
          {tx.heading}
        </h2>
        <p className="relative text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10" style={{ color: "var(--text-2)" }}>
          {tx.subheading}
        </p>

        <div className="relative flex flex-wrap items-center justify-center gap-3 mb-8">
          <a
            href="mailto:kontakt@sascha-schumbera.de"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors hover:bg-[var(--accent-h)]"
            style={{ background: "var(--accent)", color: "#fff", boxShadow: "var(--shadow)" }}
          >
            <Mail size={16} />
            kontakt@sascha-schumbera.de
          </a>
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="inline-flex items-center gap-1 px-5 py-3 rounded-full text-sm font-semibold transition-colors hover:text-[var(--accent)]"
              style={{ background: "var(--bg-card)", color: "var(--text-1)", border: "1px solid var(--border)" }}
            >
              {label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <p className="relative flex items-center justify-center gap-1.5 text-sm" style={{ color: "var(--text-2)" }}>
          <MapPin size={14} />
          {tx.location}
        </p>
      </motion.div>
    </section>
  );
}
