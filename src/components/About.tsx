"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

export default function About() {
  const mounted = useIsMounted();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { lang } = useLang();
  const tx = t[lang].about;

  return (
    <section id="about" className="px-6 py-20 md:py-28" style={{ background: "var(--bg-section)" }} ref={ref}>
      <motion.div
        initial={mounted ? { opacity: 0, y: 24 } : false}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12"
      >
        <div className="md:col-span-6">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent)" }}>{tx.tag}</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-6" style={{ color: "var(--text-1)" }}>
            {tx.heading}
          </h2>
          <div className="space-y-4 text-base md:text-[17px] leading-relaxed mb-10" style={{ color: "var(--text-2)" }}>
            <p>{tx.p1}</p>
            <p>{tx.p2}</p>
          </div>
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-1)" }}>{tx.stackLabel}</p>
          <div className="flex flex-wrap gap-2">
            {tx.stack.split(" · ").map((tool) => (
              <span key={tool} className="text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-2)" }}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <div className="rounded-3xl p-7" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}>
            <p className="text-sm font-semibold mb-5" style={{ color: "var(--text-1)" }}>{tx.timelineLabel}</p>
            <ol className="relative">
              {tx.timeline.map((item, i) => (
                <li key={item.role} className="relative pl-7 pb-6 last:pb-0">
                  {i < tx.timeline.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[5px] top-3 bottom-0 w-px" style={{ background: "var(--border)" }} />
                  )}
                  <span aria-hidden="true" className="absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full"
                        style={{ background: /^(seit|since)\b/i.test(item.period) ? "var(--accent)" : "var(--bg-card)", border: "2px solid var(--accent)" }} />
                  <p className="text-xs mb-0.5" style={{ color: "var(--text-3)" }}>{item.period}</p>
                  <p className="text-[15px] font-medium" style={{ color: "var(--text-1)" }}>{item.role}</p>
                  <p className="text-sm" style={{ color: "var(--text-2)" }}>{item.company}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
