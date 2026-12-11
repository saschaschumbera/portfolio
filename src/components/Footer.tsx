"use client";

import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

export default function Footer() {
  const { lang } = useLang();
  const tx = t[lang].footer;

  return (
    <footer className="py-6 work-rule">
      <div className="work-shell flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs" style={{ color: "var(--text-3)" }}>
          © {new Date().getFullYear()} Sascha Schumbera
        </p>
        <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-3)" }}>
          <a href="/impressum/" className="hover:opacity-80 transition-opacity underline underline-offset-4">
            {tx.impressum}
          </a>
          <a href="/datenschutz/" className="hover:opacity-80 transition-opacity underline underline-offset-4">
            {tx.datenschutz}
          </a>
        </div>
      </div>
    </footer>
  );
}
