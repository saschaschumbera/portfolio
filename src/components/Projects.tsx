"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";
import DemoVideo from "./DemoVideo";

type FeaturedMeta = {
  caseStudyUrl: string;
  github: string | null;
  demo?: { src: Record<"de" | "en", string>; poster: Record<"de" | "en", string> };
  externalLinks?: { label: string; url: string }[];
};

// Index-gekoppelt an t.<lang>.projects.featured — Reihenfolge muss übereinstimmen.
const featuredMeta: FeaturedMeta[] = [
  {
    caseStudyUrl: "/case-studies/docinspect",
    github: null,
    demo: {
      src: { de: "/projects/docinspect-demo-de.mp4", en: "/projects/docinspect-demo-en.mp4" },
      poster: { de: "/projects/docinspect-demo-de.jpg", en: "/projects/docinspect-demo-en.jpg" },
    },
  },
  {
    caseStudyUrl: "/case-studies/papierkram-orakel",
    github: "https://github.com/saschaschumbera/papierkram-orakel",
    demo: {
      src: { de: "/projects/papierkram-demo-de.mp4", en: "/projects/papierkram-demo-en.mp4" },
      poster: { de: "/projects/papierkram-demo-de.jpg", en: "/projects/papierkram-demo-en.jpg" },
    },
  },
  {
    caseStudyUrl: "/case-studies/tiktok-autopilot",
    github: null,
    demo: {
      src: { de: "/projects/tiktok-demo-de.mp4", en: "/projects/tiktok-demo-en.mp4" },
      poster: { de: "/projects/tiktok-demo-de.jpg", en: "/projects/tiktok-demo-en.jpg" },
    },
    externalLinks: [
      { label: "@gedankenguide", url: "https://www.tiktok.com/@gedankenguide" },
      { label: "@geldnerd", url: "https://www.tiktok.com/@geldnerd" },
    ],
  },
];

function FadeIn({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mounted = useIsMounted();
  return (
    <motion.div
      ref={ref}
      initial={mounted ? { opacity: 0, y: 24 } : false}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const { lang } = useLang();
  const tx = t[lang].projects;

  return (
    <section id="projects" className="px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-sm font-semibold mb-3" style={{ color: "var(--accent)" }}>{tx.tag}</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight mb-4" style={{ color: "var(--text-1)" }}>
            {tx.heading}
          </h2>
          <p className="text-base md:text-lg leading-relaxed" style={{ color: "var(--text-2)" }}>{tx.subheading}</p>
        </FadeIn>

        <div className="space-y-8 md:space-y-10">
          {tx.featured.map((item, i) => {
            const meta = featuredMeta[i];
            return (
              <FadeIn key={item.title}>
                <article
                  className="rounded-[2rem] p-5 sm:p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
                >
                  {/* Video */}
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    {meta.demo && (
                      <div className="rounded-2xl overflow-hidden">
                        <DemoVideo
                          src={meta.demo.src[lang]}
                          poster={meta.demo.poster[lang]}
                          label={tx.watchWithSound}
                          onWatchWithSound={() => setActiveVideo(meta.demo!.src[lang])}
                        />
                      </div>
                    )}
                    <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{item.demoCaption}</p>
                  </div>

                  {/* Text */}
                  <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <p className="inline-block text-xs font-semibold mb-4 px-3 py-1 rounded-full"
                       style={{ background: "var(--sage-soft)", color: "var(--sage)" }}>
                      {item.status}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight mb-1" style={{ color: "var(--text-1)" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium mb-4" style={{ color: "var(--accent)" }}>{item.subtitle}</p>
                    <p className="text-[15px] leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-7">
                      {item.metrics.map((m) => (
                        <span key={m.label} className="inline-flex items-baseline gap-1.5 px-3 py-1.5 rounded-xl text-xs"
                              style={{ background: "var(--bg-section)", color: "var(--text-2)" }}>
                          <strong className="text-sm" style={{ color: "var(--text-1)" }}>{m.value}</strong>
                          {m.label}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                      <a
                        href={meta.caseStudyUrl}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors hover:bg-[var(--accent-h)]"
                        style={{ background: "var(--accent)", color: "#fff" }}
                      >
                        {tx.readCaseStudy}
                        <ArrowUpRight size={15} />
                      </a>
                      {meta.github ? (
                        <a
                          href={meta.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium transition-colors text-[var(--text-2)] hover:text-[var(--accent)]"
                        >
                          {tx.viewCode}
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="text-xs" style={{ color: "var(--text-3)" }}>{tx.repoOnRequest}</span>
                      )}
                    </div>
                    {meta.externalLinks && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
                        {meta.externalLinks.map((link) => (
                          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                             className="text-xs transition-colors text-[var(--text-3)] hover:text-[var(--accent)]">
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <div>
        {/* Video Modal */}
        {activeVideo && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.85)" }}
            onClick={() => setActiveVideo(null)}
          >
            <div className="relative rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,0,0,0.6)", color: "#fff" }}
                aria-label="Video schließen"
              >
                <X size={14} />
              </button>
              <video
                src={activeVideo}
                controls
                autoPlay
                className="rounded-2xl max-w-[90vw]"
                style={{ maxHeight: "82vh", background: "#000" }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
