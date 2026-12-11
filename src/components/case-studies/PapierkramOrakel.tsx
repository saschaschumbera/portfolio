"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import {
  ArrowLeft,
  Shuffle,
  ShieldCheck,
  Layers,
  ScanLine,
  Target,
  FlaskConical,
  Database,
  Scissors,
  Cpu,
  FileStack,
  Lock,
  MonitorSmartphone,
  Terminal,
  HardDrive,
  Plug,
  CheckCircle2,
} from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "../LanguageProvider";
import { useTheme } from "../ThemeProvider";
import CaseHeader from "./CaseHeader";
import { caseStudyPapierkram } from "@/lib/caseStudyPapierkramTranslations";

const ACCENT = "var(--verified)";

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="work-kicker mb-3">
      {children}
    </p>
  );
}

const deepDiveIcons = [Shuffle, ShieldCheck, Layers, ScanLine, Target, FlaskConical];
const engineeringIcons = [Database, Scissors, Cpu, FileStack, Lock, MonitorSmartphone];
const swapIcons = [Terminal, HardDrive, Plug];

export default function PapierkramOrakelCaseStudy() {
  const mounted = useIsMounted();
  const { lang } = useLang();
  const { theme } = useTheme();
  const tx = caseStudyPapierkram[lang];

  const whyRef = useRef(null);
  const archRef = useRef(null);
  const shotsRef = useRef(null);
  const deepRef = useRef(null);
  const swapRef = useRef(null);
  const engRef = useRef(null);
  const resultRef = useRef(null);

  const whyInView = useInView(whyRef, { once: true, margin: "-80px" });
  const archInView = useInView(archRef, { once: true, margin: "-80px" });
  const shotsInView = useInView(shotsRef, { once: true, margin: "-80px" });
  const deepInView = useInView(deepRef, { once: true, margin: "-80px" });
  const swapInView = useInView(swapRef, { once: true, margin: "-80px" });
  const engInView = useInView(engRef, { once: true, margin: "-80px" });
  const resultInView = useInView(resultRef, { once: true, margin: "-80px" });

  // Theme is only known on the client; fall back to dark (SSR default) until mounted.
  const diagramSrc = `/case-studies/papierkram-workflow-${lang}-${mounted ? theme : "dark"}.svg`;

  return (
    <div
      className="min-h-screen workflow-case"
      style={{ background: "var(--bg-base)", color: "var(--text-1)" }}
    >
      <CaseHeader index={1} lead={tx.hero.pitch} caption={tx.demo.caption}>
        <p className="workflow-tags">
          <span>{tx.hero.tags.join(" · ")}</span>
          <a className="work-action" href={tx.repoUrl} target="_blank" rel="noopener noreferrer"><GithubIcon />{tx.repoLabel}</a>
        </p>
      </CaseHeader>

      {/* ── Why ─────────────────────────────────────────────────── */}
      <section
        ref={whyRef}
        className="py-20 px-6"
        style={{ background: "var(--bg-section)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={whyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionTag>{lang === "de" ? "Motivation" : "Motivation"}</SectionTag>
            <h2
              className="font-display text-4xl md:text-5xl tracking-tight mb-3"
              style={{ color: "var(--text-1)" }}
            >
              {tx.sections.why.title}
            </h2>
            <p
              className="text-sm max-w-3xl leading-relaxed mb-8"
              style={{ color: "var(--text-3)" }}
            >
              {tx.sections.why.content}
            </p>

            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "var(--text-3)" }}
            >
              {tx.sections.why.useCasesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {tx.sections.why.useCases.map((uc) => (
                <span
                  key={uc}
                  className="px-3 py-1.5 text-xs rounded-full"
                  style={{
                    border: "1px solid var(--border)",
                    background:
                      "color-mix(in srgb, var(--bg-card) 50%, transparent)",
                    color: "var(--text-2)",
                  }}
                >
                  {uc}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Architecture ────────────────────────────────────────── */}
      <section ref={archRef} className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={archInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionTag>{lang === "de" ? "Architektur" : "Architecture"}</SectionTag>
            <h2
              className="font-display text-4xl md:text-5xl tracking-tight mb-3"
              style={{ color: "var(--text-1)" }}
            >
              {tx.sections.architecture.title}
            </h2>
            <p
              className="text-sm mb-10 max-w-3xl leading-relaxed"
              style={{ color: "var(--text-3)" }}
            >
              {tx.sections.architecture.content}
            </p>
          </motion.div>

          {/* Workflow diagram */}
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            animate={archInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--border)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={diagramSrc}
              alt={tx.sections.architecture.diagramAlt}
              className="w-full h-auto block"
            />
          </motion.div>

          {/* Key facts */}
          <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            animate={archInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 p-6 rounded-xl"
            style={{
              border: "1px solid var(--border)",
              background: "color-mix(in srgb, var(--bg-card) 50%, transparent)",
            }}
          >
            <div className="grid md:grid-cols-3 gap-4 text-xs" style={{ color: "var(--text-3)" }}>
              {tx.sections.architecture.facts.map((fact) => (
                <div key={fact} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: ACCENT }} />
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Screenshots */}
          <div ref={shotsRef} className="mt-16">
            <motion.h3
              initial={mounted ? { opacity: 0, y: 20 } : false}
              animate={shotsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-widest uppercase mb-6"
              style={{ color: "var(--text-3)" }}
            >
              {tx.screenshots.title}
            </motion.h3>
            <div className="space-y-8">
              {tx.screenshots.items.map((shot, i) => (
                <motion.figure
                  key={shot.src}
                  initial={mounted ? { opacity: 0, y: 20 } : false}
                  animate={shotsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 * i + 0.1 }}
                  className="rounded-xl overflow-hidden"
                  style={{ border: "1px solid var(--border)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={shot.caption} className="w-full h-auto block" />
                  <figcaption
                    className="text-xs leading-relaxed p-4 text-center"
                    style={{
                      color: "var(--text-3)",
                      background: "color-mix(in srgb, var(--bg-card) 50%, transparent)",
                    }}
                  >
                    {shot.caption}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Deep Dives ──────────────────────────────────────────── */}
      <section
        ref={deepRef}
        className="py-20 px-6"
        style={{ background: "var(--bg-section)" }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={deepInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionTag>Deep Dives</SectionTag>
            <h2
              className="font-display text-4xl md:text-5xl tracking-tight mb-10"
              style={{ color: "var(--text-1)" }}
            >
              {tx.sections.deepDives.title}
            </h2>
          </motion.div>

          <div className="space-y-6">
            {tx.sections.deepDives.items.map((item, i) => {
              const Icon = deepDiveIcons[i];
              return (
                <motion.div
                  key={item.title}
                  initial={mounted ? { opacity: 0, x: -20 } : false}
                  animate={deepInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 * i + 0.2 }}
                  className="p-6 rounded-xl transition-all duration-300"
                  style={{
                    border: "1px solid var(--border)",
                    background:
                      "color-mix(in srgb, var(--bg-card) 50%, transparent)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
                      style={{ background: "var(--verified-soft)" }}
                    >
                      <Icon size={18} style={{ color: ACCENT }} />
                    </div>
                    <div>
                      <h3
                        className="text-base font-semibold mb-2"
                        style={{ color: "var(--text-1)" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-3)" }}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Swappable LLM backend ───────────────────────────────── */}
      <section ref={swapRef} className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={mounted ? { opacity: 0, y: 30 } : false}
            animate={swapInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionTag>{tx.sections.llmSwap.tag}</SectionTag>
            <h2
              className="font-display text-4xl md:text-5xl tracking-tight mb-3"
              style={{ color: "var(--text-1)" }}
            >
              {tx.sections.llmSwap.title}
            </h2>
            <p
              className="text-sm max-w-3xl leading-relaxed mb-10"
              style={{ color: "var(--text-3)" }}
            >
              {tx.sections.llmSwap.content}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {tx.sections.llmSwap.options.map((opt, i) => {
              const Icon = swapIcons[i];
              return (
                <motion.div
                  key={opt.title}
                  initial={mounted ? { opacity: 0, y: 20 } : false}
                  animate={swapInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.12 * i + 0.2 }}
                  className="p-6 rounded-xl"
                  style={{
                    border: i === 1 ? "1px solid var(--verified)" : "1px solid var(--border)",
                    background:
                      "color-mix(in srgb, var(--bg-card) 60%, transparent)",
                    boxShadow: i === 1 ? "none" : "none",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: "var(--verified-soft)" }}
                  >
                    <Icon size={18} style={{ color: ACCENT }} />
                  </div>
                  <h3
                    className="text-sm font-semibold mb-2"
                    style={{ color: "var(--text-1)" }}
                  >
                    {opt.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--text-3)" }}
                  >
                    {opt.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            initial={mounted ? { opacity: 0 } : false}
            animate={swapInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-xs text-center mt-8"
            style={{ color: "var(--text-3)" }}
          >
            {tx.sections.llmSwap.note}
          </motion.p>
        </div>
      </section>

      {/* ── Engineering + Results ───────────────────────────────── */}
      <section
        className="py-20 px-6"
        style={{ background: "var(--bg-section)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div ref={engRef}>
            <motion.div
              initial={mounted ? { opacity: 0, y: 30 } : false}
              animate={engInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <SectionTag>{tx.sections.engineering.tag}</SectionTag>
              <h2
                className="font-display text-4xl md:text-5xl tracking-tight mb-10"
                style={{ color: "var(--text-1)" }}
              >
                {tx.sections.engineering.title}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tx.sections.engineering.items.map((item, i) => {
                const Icon = engineeringIcons[i];
                return (
                  <motion.div
                    key={item.title}
                    initial={mounted ? { opacity: 0, y: 20 } : false}
                    animate={engInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.08 * i + 0.2 }}
                    className="p-5 rounded-xl"
                    style={{
                      border: "1px solid var(--border)",
                      background:
                        "color-mix(in srgb, var(--bg-card) 50%, transparent)",
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                      style={{ background: "var(--verified-soft)" }}
                    >
                      <Icon size={16} style={{ color: ACCENT }} />
                    </div>
                    <h3
                      className="text-sm font-semibold mb-2"
                      style={{ color: "var(--text-1)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--text-3)" }}
                    >
                      {item.content}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div ref={resultRef} className="mt-20">
            <motion.div
              initial={mounted ? { opacity: 0, y: 30 } : false}
              animate={resultInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <SectionTag>{lang === "de" ? "Ergebnis" : "Result"}</SectionTag>
              <h2
                className="font-display text-4xl md:text-5xl tracking-tight mb-6"
                style={{ color: "var(--text-1)" }}
              >
                {tx.sections.results.title}
              </h2>

              <div
                className="max-w-3xl mx-auto p-8 rounded-2xl"
                style={{
                  border: "1px solid var(--border-strong)",
                  background:
                    "color-mix(in srgb, var(--bg-card) 60%, transparent)",
                  boxShadow: "none",
                }}
              >
                <ShieldCheck
                  size={32}
                  className="mx-auto mb-4"
                  style={{ color: ACCENT }}
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-2)" }}
                >
                  {tx.sections.results.content}
                </p>
              </div>
            </motion.div>

            {/* Tech stack summary */}
            <motion.div
              initial={mounted ? { opacity: 0, y: 20 } : false}
              animate={resultInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12"
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4 text-center"
                style={{ color: "var(--text-3)" }}
              >
                Tech Stack
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Python",
                  "SQLite + sqlite-vec",
                  "FTS5 / BM25",
                  "Sentence-Transformers",
                  "Cross-Encoder Reranking",
                  "Tesseract OCR",
                  "PyMuPDF",
                  "FastAPI",
                  "Claude CLI",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs rounded-full"
                    style={{
                      border: "1px solid var(--border)",
                      background:
                        "color-mix(in srgb, var(--bg-card) 50%, transparent)",
                      color: "var(--text-2)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Back CTA */}
            <motion.div
              initial={mounted ? { opacity: 0 } : false}
              animate={resultInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-16 text-center"
            >
              <Link prefetch={false}
                href="/#file-papierkram-orakel"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all"
                style={{
                  background: ACCENT,
                  color: "#fff",
                  boxShadow: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "0.9";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.opacity = "1";
                }}
              >
                <ArrowLeft size={16} />
                {tx.back}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
