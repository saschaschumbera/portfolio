"use client";

import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";

export default function About() {
  const { lang } = useLang();
  const tx = t[lang].about;

  return (
    <section id="about" className="profile-section work-rule">
      <div className="work-shell profile-grid">
        <div>
          <p className="work-kicker">{tx.tag}</p>
          <h2 className="font-display section-headline">{tx.heading}</h2>
          <p>{tx.p1}</p>
          <p>{tx.p2}</p>
          <h3>{tx.stackLabel}</h3>
          <ul className="profile-tools">{tx.stack.split(" · ").map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </div>
        <div className="profile-ledger">
          <h3>{tx.timelineLabel}</h3>
          <ol>
            {tx.timeline.map(({ period, role, company }) => (
              <li key={role} className="ledger-row">
                <time>{period}</time><div><strong>{role}</strong><span>{company}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
