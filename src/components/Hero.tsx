"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, Check, MessageCircle, RotateCcw, ScanLine } from "lucide-react";
import Image from "next/image";
import { useIsMounted } from "@/hooks/useIsMounted";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

type FootnoteKey = "f1" | "f2";

function FootnoteMarker({
  num,
  id,
  active,
  onToggle,
  data,
}: {
  num: string;
  id: FootnoteKey;
  active: FootnoteKey | null;
  onToggle: (k: FootnoteKey | null) => void;
  data: { tag: string; title: string; body: string };
}) {
  const isOpen = active === id;
  return (
    <span
      className="relative inline-block align-baseline -top-[0.4em] leading-none ml-0.5"
      onMouseEnter={() => onToggle(id)}
      onMouseLeave={() => onToggle(null)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle(isOpen ? null : id);
        }}
        aria-expanded={isOpen}
        className="font-mono text-[11px] leading-none px-1 py-0.5 rounded transition-colors cursor-pointer"
        style={{
          color: "var(--verified)",
          background: isOpen ? "var(--verified-soft)" : "transparent",
          border: "1px solid var(--verified-soft)",
        }}
      >
        [{num}]
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 top-full mt-2 z-40 w-[min(290px,82vw)] p-3.5 rounded-lg text-left not-italic font-sans font-normal tracking-normal leading-normal block pointer-events-auto"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-strong)",
              boxShadow: "var(--shadow)",
            }}
          >
            <span className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono text-[10px] tracking-[0.14em]" style={{ color: "var(--verified)" }}>
                {data.tag}
              </span>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--verified)" }} />
            </span>
            <span className="block text-xs font-semibold mb-1" style={{ color: "var(--text-1)" }}>
              {data.title}
            </span>
            <span className="block text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>
              {data.body}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const mounted = useIsMounted();
  const { lang } = useLang();
  const tx = t[lang].hero;

  const [scanRun, setScanRun] = useState(0);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [stamped, setStamped] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [xrayLocked, setXrayLocked] = useState(false);
  const [hasHoveredLens, setHasHoveredLens] = useState(false);
  const [activeNote, setActiveNote] = useState<FootnoteKey | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const xrayLayerRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  const runScanSequence = useCallback(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setScanning(false);
      setVerifiedCount(4);
      setStamped(true);
      return;
    }

    setScanning(true);
    setVerifiedCount(0);
    setStamped(false);

    const timers: number[] = [];
    [420, 680, 940, 1200].forEach((ms, idx) => {
      timers.push(window.setTimeout(() => setVerifiedCount(idx + 1), ms));
    });
    timers.push(
      window.setTimeout(() => {
        setScanning(false);
        setStamped(true);
      }, 1520)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const frame = requestAnimationFrame(() => { cleanup = runScanSequence(); });
    return () => {
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, [scanRun, runScanSequence]);

  useEffect(() => {
    if (!activeNote) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNote(null);
    };
    const onDocClick = () => setActiveNote(null);
    window.addEventListener("keydown", onEsc);
    window.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("keydown", onEsc);
      window.removeEventListener("click", onDocClick);
    };
  }, [activeNote]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || xrayLocked) return;
    const card = cardRef.current;
    const layer = xrayLayerRef.current;
    const reticle = reticleRef.current;
    if (!card || !layer) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    layer.style.setProperty("--mx", `${x}px`);
    layer.style.setProperty("--my", `${y}px`);
    layer.classList.add("lens-active");

    if (reticle) {
      reticle.style.opacity = "1";
      reticle.style.transform = `translate3d(${x - 112}px, ${y - 112}px, 0)`;
    }
    if (coordsRef.current) {
      coordsRef.current.textContent = `X:${Math.round(x).toString().padStart(3, "0")} Y:${Math.round(y)
        .toString()
        .padStart(3, "0")}`;
    }
    if (!hasHoveredLens) setHasHoveredLens(true);
  };

  const handlePointerLeave = () => {
    if (xrayLocked) return;
    const layer = xrayLayerRef.current;
    const reticle = reticleRef.current;
    if (layer) layer.classList.remove("lens-active");
    if (reticle) reticle.style.opacity = "0";
  };

  const toggleXray = () => {
    setXrayLocked((prev) => {
      const next = !prev;
      if (reticleRef.current) reticleRef.current.style.opacity = "0";
      if (!next && xrayLayerRef.current) {
        xrayLayerRef.current.classList.remove("lens-active");
      }
      return next;
    });
  };

  const d = tx.dossier;

  return (
    <section className="relative pt-20 pb-14 sm:pt-24 sm:pb-20 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-between isolate overflow-hidden">
      {/* Subtle architectural millimeter grid + paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-blueprint-grid"
        style={{
          maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 paper-grain" />

      {/* Top archival document strip */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8">
        <div
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 mb-8 sm:mb-12 font-mono text-[10px] sm:text-[11px] tracking-[0.14em]"
          style={{
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            color: "var(--text-3)",
          }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span style={{ color: "var(--text-2)" }}>{tx.docId}</span>
            <span aria-hidden="true">·</span>
            <span>{tx.scope}</span>
            <span className="hidden md:inline" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline">{tx.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: stamped ? "var(--verified)" : "var(--warn)",
                boxShadow: stamped ? "0 0 8px var(--verified)" : "none",
              }}
            />
            <span style={{ color: stamped ? "var(--verified)" : "var(--warn)" }}>
              {stamped ? tx.statusVerified : tx.statusScanning}
            </span>
          </div>
        </div>
      </div>

      {/* Main 12-column editorial spread */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT: Editorial Typography + Footnotes + Actions */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 min-w-0"
        >
          <p
            className="font-mono text-[11px] tracking-[0.16em] mb-5 flex items-center gap-2"
            style={{ color: "var(--text-3)" }}
          >
            <span style={{ color: "var(--verified)" }}>{"//"}</span>
            <span>{tx.eyebrow}</span>
          </p>

          <h1
            className="font-display text-[clamp(2.8rem,12.5vw,3.75rem)] sm:text-[4.4rem] lg:text-[4.9rem] xl:text-[5.6rem] leading-[0.96] tracking-[-0.02em] mb-7"
            style={{ color: "var(--text-1)" }}
          >
            {tx.headlineStart}
            <span className="italic relative inline-block" style={{ color: "var(--text-1)" }}>
              <span className="relative z-10">{tx.headlineEmphasis}</span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0.5 sm:bottom-1 h-[2px] rounded-full"
                style={{ background: "var(--verified)", opacity: 0.9 }}
              />
            </span>
            <FootnoteMarker
              num="1"
              id="f1"
              active={activeNote}
              onToggle={setActiveNote}
              data={tx.footnotes.f1}
            />
          </h1>

          <p
            className="text-base sm:text-lg leading-[1.68] max-w-xl mb-9"
            style={{ color: "var(--text-2)" }}
          >
            {tx.introPart1}
            <FootnoteMarker
              num="2"
              id="f2"
              active={activeNote}
              onToggle={setActiveNote}
              data={tx.footnotes.f2}
            />
            {tx.introPart2}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                background: "var(--text-1)",
                color: "var(--bg-base)",
              }}
            >
              <span>{tx.ctaCases}</span>
              <ArrowDownRight size={15} />
            </a>

            <button
              type="button"
              onClick={toggleXray}
              aria-pressed={xrayLocked}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-md text-sm font-mono transition-colors cursor-pointer"
              style={{
                background: xrayLocked ? "var(--verified-soft)" : "var(--bg-card)",
                border: `1px solid ${xrayLocked ? "var(--verified)" : "var(--border-strong)"}`,
                color: xrayLocked ? "var(--verified)" : "var(--text-1)",
              }}
            >
              <ScanLine size={15} />
              <span>{xrayLocked ? tx.ctaXrayOn : tx.ctaXrayOff}</span>
            </button>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("chatbot:open"))}
              className="inline-flex items-center gap-2 py-3 pr-3 pl-0 sm:pl-3 text-sm transition-colors hover:text-[var(--text-1)] cursor-pointer"
              style={{ color: "var(--text-2)" }}
            >
              <MessageCircle size={15} style={{ color: "var(--verified)" }} />
              <span>{tx.askBot}</span>
            </button>
          </div>

          {/* 4-Project Verified Metric Ticker */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pt-6"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {tx.ticker.map((item) => (
              <div key={item.source} className="min-w-0">
                <p
                  className="font-display text-2xl sm:text-3xl leading-none mb-1.5"
                  style={{ color: "var(--text-1)" }}
                >
                  {item.value}
                </p>
                <p className="text-[11px] leading-snug mb-1" style={{ color: "var(--text-2)" }}>
                  {item.label}
                </p>
                <p className="font-mono text-[10px] tracking-wider uppercase" style={{ color: "var(--text-3)" }}>
                  {item.source}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: Interactive „Prüf-Dossier“ with Scan Beam & Cursor X-Ray Lens */}
        <motion.div
          initial={mounted ? { opacity: 0, y: 22 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 min-w-0"
        >
          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={(e) => {
              // On touch screens, tapping the sheet toggles the X-ray layer
              if (e.detail > 0 && window.matchMedia("(hover: none)").matches) {
                toggleXray();
              }
            }}
            className="relative rounded-xl overflow-hidden select-none"
            style={{
              background: "var(--bg-paper)",
              border: "1px solid var(--border-strong)",
              boxShadow: "var(--shadow)",
              cursor: xrayLocked ? "pointer" : "crosshair",
            }}
          >
            {/* ── LAYER A: Human-readable „Papier-Schicht“ ─────────────────── */}
            <div className="p-5 sm:p-6 relative">
              {/* Top document header */}
              <div
                className="flex items-center justify-between gap-2 pb-3.5 mb-5 font-mono text-[10px] tracking-[0.14em]"
                style={{ borderBottom: "1px solid var(--border)", color: "var(--text-3)" }}
              >
                <span>{d.header}</span>
                <div className="flex items-center gap-2">
                  {/* Tiny decorative barcode */}
                  <span className="hidden sm:inline-flex items-center gap-[2px] h-3 opacity-50" aria-hidden="true">
                    <span className="w-[1px] h-full bg-current" />
                    <span className="w-[2px] h-full bg-current" />
                    <span className="w-[1px] h-full bg-current" />
                    <span className="w-[3px] h-full bg-current" />
                    <span className="w-[1px] h-full bg-current" />
                  </span>
                  <span style={{ color: "var(--verified)" }}>{d.conf}</span>
                </div>
              </div>

              {/* Identity row with archival „Lichtbild“ portrait */}
              <div className="flex items-start gap-4 pb-5 mb-5" style={{ borderBottom: "1px solid var(--border)" }}>
                <div
                  className="relative w-20 h-24 sm:w-[88px] sm:h-[106px] shrink-0 rounded-md overflow-hidden"
                  style={{ border: "1px solid var(--border-strong)", background: "var(--bg-section)" }}
                >
                  <Image
                    src="/profile.jpg"
                    alt="Sascha Schumbera"
                    width={176}
                    height={212}
                    sizes="96px"
                    className="w-full h-full object-cover object-top"
                    priority
                  />
                  {/* Corner registration marks */}
                  <span aria-hidden="true" className="absolute top-1 left-1 w-2 h-2 border-t border-l" style={{ borderColor: "var(--verified)" }} />
                  <span aria-hidden="true" className="absolute top-1 right-1 w-2 h-2 border-t border-r" style={{ borderColor: "var(--verified)" }} />
                  <span aria-hidden="true" className="absolute bottom-1 left-1 w-2 h-2 border-b border-l" style={{ borderColor: "var(--verified)" }} />
                  <span aria-hidden="true" className="absolute bottom-1 right-1 w-2 h-2 border-b border-r" style={{ borderColor: "var(--verified)" }} />
                </div>

                <div className="min-w-0 flex-1 space-y-2.5">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.14em]" style={{ color: "var(--text-3)" }}>
                      {d.ownerLabel}
                    </p>
                    <p className="font-display text-2xl leading-tight" style={{ color: "var(--text-1)" }}>
                      {d.ownerValue}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.14em]" style={{ color: "var(--text-3)" }}>
                        {d.bgLabel}
                      </p>
                      <p className="text-xs font-medium" style={{ color: "var(--text-2)" }}>
                        {d.bgValue}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[9px] tracking-[0.14em]" style={{ color: "var(--text-3)" }}>
                        {d.studyLabel}
                      </p>
                      <p className="text-xs font-medium" style={{ color: "var(--text-2)" }}>
                        {d.studyValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Audited Case File Rows */}
              <div className="mb-4">
                <p
                  className="font-mono text-[9px] tracking-[0.15em] mb-3"
                  style={{ color: "var(--text-3)" }}
                >
                  {d.tableTitle}
                </p>

                <div className="space-y-2">
                  {d.rows.map((row, idx) => {
                    const checked = verifiedCount > idx;
                    return (
                      <div
                        key={row.id}
                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-md transition-colors duration-300"
                        style={{
                          background: checked ? "var(--bg-section)" : "transparent",
                          border: `1px solid ${checked ? "var(--border-strong)" : "var(--border)"}`,
                        }}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-[10px]" style={{ color: "var(--text-3)" }}>
                            {row.id}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate" style={{ color: "var(--text-1)" }}>
                              {row.name}
                            </p>
                            <p className="text-[11px] truncate" style={{ color: "var(--text-3)" }}>
                              {row.tag}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className="font-mono text-[11px]"
                            style={{ color: checked ? "var(--text-1)" : "var(--text-3)" }}
                          >
                            {row.metric}
                          </span>
                          <span
                            className="w-5 h-5 rounded flex items-center justify-center transition-all duration-300"
                            style={{
                              background: checked ? "var(--verified-soft)" : "transparent",
                              border: `1px solid ${checked ? "var(--verified)" : "var(--border)"}`,
                              color: "var(--verified)",
                            }}
                          >
                            {checked && <Check size={11} strokeWidth={2.5} />}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="dossier-footer">
                <span>{lang === "de" ? "01–04 / PRIVATE PROJEKTE" : "01–04 / PRIVATE PROJECTS"}</span>
              {/* Ink Verification Stamp */}
              <AnimatePresence>
                {stamped && (
                  <motion.div
                    initial={{ opacity: 0, scale: 1.2, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: -7 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    aria-label={`${d.stampTop} ${d.stampSub}`}
                    className="dossier-stamp px-3 py-1.5 border-2 font-mono text-center"
                    style={{
                      borderColor: "var(--verified)",
                      color: "var(--verified)",
                      background: "var(--bg-paper)",
                      boxShadow: "0 0 0 2px var(--bg-paper)",
                    }}
                  >
                    <span className="block text-[11px] font-bold tracking-[0.2em] leading-none">
                      {d.stampTop}
                    </span>
                    <span className="block text-[8px] tracking-[0.14em] mt-0.5 opacity-85">
                      {d.stampSub}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            </div>

            {/* ── LAYER B: Technical „Röntgen / OCR-Schicht“ (CSS Radial Mask) ── */}
            <div
              ref={xrayLayerRef}
              aria-hidden={!xrayLocked}
              className={`absolute inset-0 p-5 sm:p-6 bg-xray-grid pointer-events-none ${
                xrayLocked ? "xray-lens-full" : "xray-lens-layer"
              }`}
              style={{
                backgroundColor: "#070b09",
                color: "#d9f8ea",
              }}
            >
              {/* X-ray header */}
              <div
                className="flex items-center justify-between gap-2 pb-3.5 mb-5 font-mono text-[10px] tracking-[0.14em]"
                style={{ borderBottom: "1px solid rgba(63,211,154,0.28)", color: "#3fd39a" }}
              >
                <span>{d.headerXray}</span>
                <span>BBOX: 8 · OK</span>
              </div>

              {/* X-ray portrait bbox + JSON fields */}
              <div
                className="flex items-start gap-4 pb-5 mb-5"
                style={{ borderBottom: "1px solid rgba(63,211,154,0.28)" }}
              >
                <div
                  className="relative w-20 h-24 sm:w-[88px] sm:h-[106px] shrink-0 rounded-md overflow-hidden flex flex-col justify-between p-1.5 font-mono text-[8px]"
                  style={{
                    border: "1px dashed #3fd39a",
                    background: "rgba(63, 211, 154, 0.08)",
                    color: "#3fd39a",
                  }}
                >
                  <div className="flex justify-between">
                    <span>FACE</span>
                    <span>0.994</span>
                  </div>
                  <div className="mx-auto w-8 h-8 rounded-full border border-dashed border-[#3fd39a]/70 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3fd39a]" />
                  </div>
                  <div className="text-[7px] opacity-80">[24,18,88,104]</div>
                </div>

                <div className="min-w-0 flex-1 font-mono text-[10px] sm:text-[11px] leading-[1.55] space-y-1">
                  <p className="text-[#3fd39a]/70">{"{"}</p>
                  <p className="pl-2 truncate">
                    <span className="text-[#3fd39a]">&quot;holder&quot;</span>: &quot;S. Schumbera&quot;,
                  </p>
                  <p className="pl-2 truncate">
                    <span className="text-[#3fd39a]">&quot;domain&quot;</span>: &quot;banking_10y&quot;,
                  </p>
                  <p className="pl-2 truncate">
                    <span className="text-[#3fd39a]">&quot;degree&quot;</span>: &quot;BSc_Applied_AI&quot;,
                  </p>
                  <p className="pl-2 truncate">
                    <span className="text-[#f2c14e]">&quot;blackbox&quot;</span>: false
                  </p>
                  <p className="text-[#3fd39a]/70">{"}"}</p>
                </div>
              </div>

              {/* X-ray deterministic rule assertions */}
              <div className="mb-4">
                <p className="font-mono text-[9px] tracking-[0.15em] mb-3 text-[#3fd39a]">
                  {d.tableTitleXray}
                </p>

                <div className="space-y-2">
                  {d.rows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-md font-mono"
                      style={{
                        background: "rgba(63, 211, 154, 0.07)",
                        border: "1px dashed rgba(63, 211, 154, 0.42)",
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] text-[#3fd39a] truncate">{row.xrayRule}</p>
                        <p className="text-[9px] text-[#8dcbb1] truncate">
                          bbox[{row.id}] · {row.metric}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-[#3fd39a] shrink-0">OK</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex items-center justify-between pt-3 font-mono text-[9px] sm:text-[10px] text-[#3fd39a]"
                style={{ borderTop: "1px dashed rgba(63,211,154,0.35)" }}
              >
                <span className="truncate">{d.xrayFooter}</span>
              </div>
            </div>

            {/* ── Laser Scan Beam (initial + replay) ───────────────────────── */}
            <AnimatePresence>
              {scanning && (
                <motion.div
                  key={`beam-${scanRun}`}
                  aria-hidden="true"
                  initial={{ top: "-8%", opacity: 0 }}
                  animate={{ top: "105%", opacity: [0, 1, 1, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.48, ease: [0.35, 0, 0.25, 1] }}
                  className="pointer-events-none absolute left-0 right-0 h-14 z-20"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 0%, rgba(63, 211, 154, 0.22) 85%, rgba(63, 211, 154, 0.95) 100%)",
                    borderBottom: "2px solid var(--verified)",
                  }}
                />
              )}
            </AnimatePresence>

            {/* ── Glowing Cursor Reticle Ring (Desktop hover) ──────────────── */}
            <div
              ref={reticleRef}
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-0 left-0 w-[224px] h-[224px] rounded-full z-30 transition-opacity duration-200"
              style={{
                opacity: 0,
                border: "1px solid rgba(63, 211, 154, 0.72)",
                boxShadow: "0 0 28px rgba(63, 211, 154, 0.16), inset 0 0 20px rgba(63, 211, 154, 0.08)",
              }}
            >
              <span
                ref={coordsRef}
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap"
                style={{
                  background: "#070b09",
                  color: "#3fd39a",
                  border: "1px solid rgba(63, 211, 154, 0.4)",
                }}
              >
                X:000 Y:000
              </span>
            </div>
          </div>

          {/* Subtle interactive helper bar under dossier */}
          <div className="flex items-center justify-between gap-3 mt-3 px-1 font-mono text-[10px]" style={{ color: "var(--text-3)" }}>
            <span className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: xrayLocked || hasHoveredLens ? "var(--verified)" : "var(--text-3)",
                }}
              />
              <span className="hidden lg:inline">{tx.lensHint}</span>
              <span className="lg:hidden">{tx.lensHintMobile}</span>
            </span>

            <button
              type="button"
              onClick={() => setScanRun((n) => n + 1)}
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text-1)] cursor-pointer shrink-0"
              style={{ color: "var(--text-3)" }}
            >
              <RotateCcw size={11} />
              <span>{tx.replayScan}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom breathing spacer */}
      <div className="h-4 lg:h-6" aria-hidden="true" />
    </section>
  );
}
