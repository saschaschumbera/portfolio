"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLang } from "./LanguageProvider";

export default function AssistantStage() {
  const { lang } = useLang();
  const de = lang === "de";
  const [question, setQuestion] = useState("");
  const examples = de
    ? ["Wie prüft DocInspect eine Abrechnung?", "Wie findet das Orakel seine Quellen?", "Wie arbeitet Content Autopilot?", "Wie prüft Essensplan den Warenkorb?"]
    : ["How does DocInspect check a payslip?", "How does the Orakel find its sources?", "How does Content Autopilot work?", "How does Essensplan verify the cart?"];

  function ask(text: string) {
    window.dispatchEvent(new CustomEvent("chatbot:open", { detail: text }));
    setQuestion("");
  }

  return (
    <section id="assistant" className="assistant-stage work-rule">
      <div className="work-shell assistant-grid">
        <div>
          <p className="work-kicker">{de ? "Portfolio-Assistent" : "Portfolio assistant"}</p>
          <h2 className="font-display section-headline">{de ? "Frag mich." : "Ask me."}</h2>
          <p>{de ? "Wie wird ein Netto geprüft? Was passiert bei einem fehlenden Artikel? Der Assistent durchsucht sein Projektwissen lokal in deinem Browser." : "How is net pay checked? What happens when an item is missing? The assistant searches its project knowledge locally in your browser."}</p>
        </div>
        <div className="assistant-paper">
          <form onSubmit={(event) => { event.preventDefault(); ask(question.trim()); }}>
            <label htmlFor="portfolio-question"><MessageCircle size={18} aria-hidden="true" />{de ? "Deine Frage" : "Your question"}</label>
            <div className="assistant-input">
              <input id="portfolio-question" type="text" maxLength={400} value={question} onChange={(event) => setQuestion(event.target.value)}
                placeholder={de ? "Frag nach einem Projekt …" : "Ask about a project …"} />
              <button className="work-action work-action-solid" type="submit">{de ? "Fragen" : "Ask"}<ArrowUpRight size={16} aria-hidden="true" /></button>
            </div>
          </form>
          <ul>
            {examples.map((example) => <li key={example}><button type="button" onClick={() => ask(example)}>{example}<ArrowUpRight size={15} aria-hidden="true" /></button></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
