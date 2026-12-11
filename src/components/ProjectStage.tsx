"use client";

import { useState } from "react";
import { ArrowDown, Check, CircleAlert, FileText } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { projectStories } from "@/lib/projectStories";

export default function ProjectStage({ index }: { index: number }) {
  const [active, setActive] = useState(0);
  const { lang } = useLang();
  const de = lang === "de";
  const story = projectStories[lang][index];
  const step = story.steps[active];
  const receiptQuantities = ["300 g", "2×", "1×", de ? "2 EL" : "2 tbsp"];
  const money = new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-IE", {
    style: "currency", currency: "EUR", maximumFractionDigits: 0,
  });

  return (
    <div className={`project-stage stage-${index}`}>
      <header className="stage-header">
        <span>{story.label}</span>
        <span><i />{de ? "Interaktives Beispiel" : "Interactive example"}</span>
      </header>
      <h3 className="stage-title font-display">{story.title}</h3>
      <div className="stage-controls" role="group" aria-label={story.label}>
        {story.steps.map((item, i) => (
          <button key={i} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <span aria-hidden="true">{i + 1}.</span> {item.name}
          </button>
        ))}
      </div>

      <div className="stage-result" aria-live="polite">
        {index === 0 && (
          <div className={`sample-slip ${active > 0 ? "sample-slip-scan" : ""}`}>
            <div className="sample-cap"><FileText size={15} />{de ? "Musterabrechnung" : "Sample payslip"}</div>
            <dl>
              {(de ? ["Brutto", "Abzüge", "Netto laut Beleg"] : ["Gross", "Deductions", "Net on slip"]).map((label, i) => (
                <div key={label} className={active === 2 && i === 2 ? "sample-flag" : ""}>
                  <dt>{label}</dt><dd>{money.format([3400, 840, 2860][i])}</dd>
                </div>
              ))}
              {active === 2 && <div><dt>{de ? "Netto berechnet" : "Calculated net"}</dt><dd>{money.format(2560)}</dd></div>}
            </dl>
          </div>
        )}

        {index === 1 && (
          <div className="source-map">
            {[0, 1, 2].map((i) => (
              <div key={i} className="source-unit">
                {i > 0 && <span className="source-link" data-linked={active >= i}><ArrowDown size={16} aria-hidden="true" /></span>}
                <div className="source-node" data-current={i === active} data-linked={active >= i}>
                  <span>{story.steps[i].name}</span>
                  <strong>{active >= i ? story.steps[i].title : "—"}</strong>
                </div>
              </div>
            ))}
          </div>
        )}

        {index === 2 && (
          <div className="worker-board">
            <div className="sample-cap">SQLite <span>›</span> {de ? "Auftragsbuch" : "Job ledger"} <span className="ml-auto">#042</span></div>
            {story.steps.map((item, i) => (
              <div className="worker-row" key={i} data-current={active === i}>
                <span>{item.name}</span>
                <span className="worker-meter" aria-hidden="true"><i /></span>
                <span>{active === i ? (de ? "Im Fokus" : "In focus") : "—"}</span>
              </div>
            ))}
          </div>
        )}

        {index === 3 && (
          <div className="shopping-receipt">
            <div className="sample-cap"><span>ESSENSPLAN</span><span>{de ? "MUSTER" : "SAMPLE"}</span></div>
            <div className="receipt-dish">{de ? "Zitronenpasta" : "Lemon pasta"}</div>
            <ul>
              {(de ? ["Pasta", "Zitronen", "Basilikum", "Olivenöl"] : ["Pasta", "Lemons", "Basil", "Olive oil"]).map((name, i) => (
                <li key={name}>
                  {name}
                  {i === 3 && active >= 2 ? <span>{de ? "Vorrat" : "Pantry"}</span>
                    : active === 4 && i === 2 ? <span className="sample-flag"><CircleAlert size={13} />{de ? "Fehlt" : "Missing"}</span>
                    : active === 4 ? <span className="receipt-ok"><Check size={13} />{de ? "Bestätigt" : "Confirmed"}</span>
                    : <span>{receiptQuantities[i]}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="stage-explanation">
          <strong>{step.title}</strong>
          <p>{step.detail}</p>
        </div>
      </div>
    </div>
  );
}
