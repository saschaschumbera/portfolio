"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, FileSearch, Workflow } from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

// Reihenfolge wie t.<lang>.help.items
const icons = [FileSearch, BookOpen, Workflow];
const tones = [
  { bg: "var(--accent-soft)", fg: "var(--accent)" },
  { bg: "var(--sage-soft)", fg: "var(--sage)" },
  { bg: "var(--gold-soft)", fg: "var(--accent-gold)" },
];

export default function Help() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mounted = useIsMounted();
  const { lang } = useLang();
  const tx = t[lang].help;

  return (
    <section className="px-6 py-20 md:py-24" style={{ background: "var(--bg-section)" }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent)" }}>{tx.tag}</p>
        <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-12" style={{ color: "var(--text-1)" }}>
          {tx.heading}
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {tx.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={mounted ? { opacity: 0, y: 20 } : false}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl p-7"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                     style={{ background: tones[i].bg, color: tones[i].fg }}>
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-medium mb-2" style={{ color: "var(--text-1)" }}>{item.title}</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-2)" }}>{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
