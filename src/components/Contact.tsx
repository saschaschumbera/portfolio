"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

const email = "kontakt@sascha-schumbera.de";

export default function Contact() {
  const { lang } = useLang();
  const tx = t[lang].contact;
  const [now, setNow] = useState<Date>();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = now?.toLocaleTimeString(lang === "de" ? "de-DE" : "en-GB", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const link = document.getElementById("contact-email");
      if (!link) return;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(link);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }

  return (
    <section id="contact" className="contact-section work-rule bg-blueprint-grid">
      <div className="work-shell">
        <p className="work-kicker">{tx.tag}</p>
        <h2 className="font-display section-headline">{tx.heading}</h2>
        <p className="contact-note">{tx.subheading}</p>
        <a id="contact-email" className="contact-email font-display" href={`mailto:${email}`}>{email}</a>
        <div className="contact-details">
          <div className="work-actions">
            <button type="button" className="work-action" onClick={copyEmail}><Copy size={15} aria-hidden="true" />{tx.copy}</button>
            <a className="work-action" href="https://github.com/saschaschumbera">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a className="work-action" href="https://www.linkedin.com/in/sascha-schumbera/">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
            <span className={copied ? "contact-stamp" : undefined} role="status">{copied && tx.copied}</span>
          </div>
          <div className="contact-clock"><span>{tx.location}</span><time dateTime={now?.toISOString()}>{time ?? "—"}</time></div>
        </div>
      </div>
    </section>
  );
}
