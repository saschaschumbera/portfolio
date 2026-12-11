"use client";

import Link from "next/link";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLang } from "./LanguageProvider";
import CommandPalette from "./CommandPalette";
import { t } from "@/lib/translations";

const sectionIds = ["projects", "about", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { toggle } = useTheme();
  const { lang, toggle: toggleLang } = useLang();
  const tx = t[lang].nav;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link prefetch={false}
          href="/"
          className="flex items-center gap-3 group"
          style={{ color: "var(--text-1)" }}
        >
          <span
            className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ background: "var(--verified)" }}
            aria-hidden="true"
          />
          <span className="text-sm font-medium tracking-tight">Sascha Schumbera</span>

        </Link>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {tx.links.map((l) => {
            const isActive = activeSection === l.href;
            return (
              <li key={l.href}>
                <a
                  href={`/${l.href}`}
                  className="inline-flex items-baseline gap-1.5 text-sm transition-colors duration-200 hover:text-[var(--text-1)]"
                  style={{ color: isActive ? "var(--text-1)" : "var(--text-2)" }}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: isActive ? "var(--verified)" : "var(--text-3)" }}
                  >
                    {l.num}
                  </span>
                  <span>{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop controls */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("palette:open"))}
            className="inline-flex items-center gap-2 text-xs px-2.5 py-1.5 rounded-md transition-colors hover:border-[var(--border-strong)]"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-2)",
            }}
          >
            <Search size={12} style={{ color: "var(--verified)" }} />
            <span>{tx.cmdHint}</span>
            <kbd
              className="font-mono text-[10px] px-1 py-0.5 rounded"
              style={{ background: "var(--bg-base)", color: "var(--text-3)", border: "1px solid var(--border)" }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="font-mono text-[11px] font-medium px-2.5 py-1.5 rounded-md transition-colors hover:text-[var(--text-1)]"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-2)",
              background: "var(--bg-card)",
            }}
            aria-label="Switch language"
          >
            {lang === "de" ? "EN" : "DE"}
          </button>

          <button
            type="button"
            onClick={toggle}
            aria-label={lang === "de" ? "Farbschema umschalten" : "Switch color theme"}
            className="w-8 h-8 rounded-md flex items-center justify-center transition-colors hover:text-[var(--text-1)]"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-2)",
            }}
          >
            <span className="theme-icon theme-icon-sun" aria-hidden="true">
              <Sun size={14} />
            </span>
            <span className="theme-icon theme-icon-moon" aria-hidden="true">
              <Moon size={14} />
            </span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-2)",
              background: "var(--bg-card)",
            }}
            aria-label="Switch language"
          >
            {lang === "de" ? "EN" : "DE"}
          </button>

          <button
            type="button"
            onClick={toggle}
            aria-label={lang === "de" ? "Farbschema umschalten" : "Switch color theme"}
            className="w-8 h-8 rounded-md flex items-center justify-center"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-2)",
            }}
          >
            <span className="theme-icon theme-icon-sun" aria-hidden="true">
              <Sun size={14} />
            </span>
            <span className="theme-icon theme-icon-moon" aria-hidden="true">
              <Moon size={14} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={lang === "de" ? "Menü" : "Menu"}
            aria-expanded={menuOpen}
            className="w-8 h-8 flex items-center justify-center"
            style={{ color: "var(--text-1)" }}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="absolute top-16 -mt-px left-0 right-0 h-px origin-left"
        style={{
          scaleX: progress,
          background: "var(--verified)",
          opacity: scrolled ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "var(--nav-bg)",
              backdropFilter: "blur(14px)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {tx.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={`/${l.href}`}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-baseline gap-2 text-sm"
                    style={{ color: "var(--text-1)" }}
                  >
                    <span className="font-mono text-[11px]" style={{ color: "var(--verified)" }}>
                      {l.num}
                    </span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
              <li><button type="button" className="work-action" onClick={() => { setMenuOpen(false); window.dispatchEvent(new Event("palette:open")); }}><Search size={14} />{tx.cmdHint}</button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
    <CommandPalette />
    </>
  );
}
