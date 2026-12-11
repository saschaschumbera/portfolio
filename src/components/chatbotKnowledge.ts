export type Rule = { keywords: string[]; answer: string };

export const RULES: Rule[] = [
  { keywords: ["docinspect", "gehaltsabrechnung", "netto", "lohndokument"], answer: "DocInspect ist ein privates Projekt zur Prüfung von Gehaltsabrechnungen. OCR und KI lesen Werte aus, feste Regeln prüfen Summen und Kennnummern. Im synthetischen Eval wurden 45 von 45 Manipulationen erkannt. Auf öffentlichen Mustern echter Lohnprogramme gab es durch Regeln oder Lesefehler kein fälschliches ROT. Die Demo zeigt synthetische Dokumente. Der Code ist unter MIT-Lizenz auf GitHub." },
  { keywords: ["papierkram", "orakel", "rag", "bm25", "quellenpflicht"], answer: "Papierkram-Orakel macht Dokumente durchsuchbar und nennt bei Antworten Datei und Seite. Suche und Ranking laufen lokal. Bei kleinen Sammlungen kann der gesamte relevante Kontext an ein konfigurierbares Sprachmodell gehen, bei größeren greift die Hybrid-Suche. Jede Aussage zitiert den Wortlaut, und der Code prüft, ob das Zitat wirklich im Dokument steht; sonst wird sie als nicht belegt markiert. Im Eval waren 20 von 20 Antworten korrekt, alle 51 Zitate standen wörtlich im Dokument. Der Code ist auf GitHub." },
  { keywords: ["autopilot", "tiktok", "instagram", "youtube", "auftragsbuch", "worker", "reichweite", "follower", "aufrufe"], answer: "Content Autopilot hält Produktion und Veröffentlichung in einem SQLite-Auftragsbuch fest. Vier getrennte Ausführungsspuren planen, bauen, laden hoch und prüfen. Heute laufen sechs Kanäle auf TikTok, Instagram und YouTube; Stand Dezember 2026 sind 563 Tests grün und doctor meldet null Fehler. Reichweite am 11. Dezember 2026: 15.572 Follower und Abos auf zehn Konten, 7.513 Veröffentlichungen, 5,57 Millionen TikTok-Aufrufe im erfassten Studio-Zeitraum, 565.337 YouTube-Aufrufe seit Kanalstart und 506.281 Instagram-Aufrufe in 90 Tagen. Skripte schreiben drei Sprachmodell-Anbieter reihum, geprüft wird nie vom Autor. Das lokale Dashboard zeigt ungeklärte Fälle und ermöglicht fortsetzbare Eingriffe." },
  { keywords: ["essensplan", "picnic", "warenkorb", "wochenplan", "vorrat"], answer: "Essensplan verbindet Rezeptimport, Wochenplan, Vorrat und Picnic-Einkauf. Die App und ihre SQLite-Datenbank laufen im Heim-WLAN. Nach dem Übertragen kontrolliert sie den Warenkorb nach zwei Sekunden und bei fehlenden Artikeln nach fünf Sekunden erneut. Die öffentliche Bühne zeigt erfundene Daten." },
  { keywords: ["glanzstück", "glanzstueck", "bleib24", "haircash"], answer: "Glanzstück Media zeigt Produkt- und Erklärvideos. Zwei Beispiele sind bleib24, die digitale Stempelkarte für Apple und Google Wallet, und Haircash NX, eine Kassen- und Salonsoftware. Die Beispiele führen zu glanzstueck-media.de." },
  { keywords: ["projekte", "projekt", "werkschau", "fallakten", "portfolio"], answer: "Die vier privaten Projekte sind DocInspect, Papierkram-Orakel, Content Autopilot und Essensplan. Jedes hat eine interaktive Vorschau und eine eigene Fallakte. Glanzstück Media zeigt zusätzlich zwei Kundenprojekte." },
  { keywords: ["hintergrund", "werdegang", "profil", "studium", "kreditrisiko"], answer: "Sascha arbeitet in der Kreditrisikosteuerung und studiert Angewandte KI. In seinen privaten Projekten interessiert ihn, wie Ergebnisse durch Regeln, Quellen oder einen zweiten Abgleich überprüfbar werden. Sein Werdegang steht im Profil." },
  { keywords: ["werkzeuge", "tech-stack", "python", "typescript", "sql"], answer: "Sascha nutzt unter anderem Python, SQL, TypeScript, OCR, Sprachmodelle und lokale Suche. Die Werkschau verwendet Next.js und einen lokalen semantischen Assistenten im Browser." },
  { keywords: ["kontakt", "e-mail", "mail", "schreiben", "erreichen"], answer: "Für Fragen zu einem Projekt oder zum Austausch erreichst du Sascha unter kontakt@sascha-schumbera.de." },
  { keywords: ["hallo", "hi", "hey", "hilfe"], answer: "Hallo! Frag mich zu DocInspect, Papierkram-Orakel, Content Autopilot, Essensplan oder zum Profil." },
];

export const RULES_EN: Rule[] = [
  { keywords: ["docinspect", "payslip", "payroll", "net pay"], answer: "DocInspect is a private project for checking payslips. OCR and AI extract values, then deterministic rules validate totals and identifiers. It detected 45 of 45 manipulations in its synthetic evaluation. Rules and reading errors produced zero false RED flags on public samples from real payroll systems. The demo uses synthetic documents. The code is on GitHub under the MIT license." },
  { keywords: ["papierkram", "orakel", "rag", "bm25", "citations"], answer: "Papierkram-Orakel makes documents searchable and cites the file and page in its answers. Search and ranking run locally. Small collections can go straight to a configurable language model, while larger ones use hybrid search. Every statement quotes the source verbatim, and the code checks that the quote really is in the document; otherwise it is marked as unverified. The evaluation recorded 20 of 20 correct answers, with all 51 quotes found verbatim. The code is on GitHub." },
  { keywords: ["autopilot", "tiktok", "instagram", "youtube", "ledger", "worker", "reach", "followers", "views"], answer: "Content Autopilot records production and publishing in a SQLite ledger. Four execution lanes schedule, build, upload and check jobs. Six channels now run on TikTok, Instagram and YouTube; as of December 2026, 563 tests pass and doctor reports zero errors. Reach on December 11, 2026: 15,572 followers and subscribers on ten accounts, 7,513 posts, 5.57 million TikTok views in the tracked Studio period, 565,337 YouTube views since channel launch and 506,281 Instagram views over 90 days. Three language-model providers take turns writing scripts, and the reviewer is never the author. A local dashboard shows unresolved jobs and supports resumable interventions." },
  { keywords: ["essensplan", "picnic", "cart", "meal plan", "pantry"], answer: "Essensplan combines recipe imports, weekly meal plans, pantry checks and Picnic shopping. The app and its SQLite database run on the home network. After adding products, it checks the cart after two seconds, then again after five seconds if items are missing. The public example uses fictional data." },
  { keywords: ["glanzstück", "glanzstueck", "bleib24", "haircash"], answer: "Glanzstück Media showcases product and explainer videos. Two examples are bleib24, a digital stamp card for Apple and Google Wallet, and Haircash NX, a point-of-sale and salon app. See glanzstueck-media.de for the work." },
  { keywords: ["projects", "project", "showcase", "portfolio", "case files"], answer: "The four private projects are DocInspect, Papierkram-Orakel, Content Autopilot and Essensplan. Each has an interactive preview and its own case study. Glanzstück Media also showcases two client projects." },
  { keywords: ["background", "profile", "credit risk", "studies"], answer: "Sascha works in credit risk management and studies Applied AI. In his private projects he explores how rules, source citations and follow-up checks make results verifiable. See the profile for his background." },
  { keywords: ["tools", "tech stack", "python", "typescript", "sql"], answer: "Sascha uses tools including Python, SQL, TypeScript, OCR, language models and local search. This showcase uses Next.js and a local semantic assistant in the browser." },
  { keywords: ["contact", "email", "write", "reach"], answer: "For project questions or a conversation, email Sascha at kontakt@sascha-schumbera.de." },
  { keywords: ["hello", "hi", "hey", "help"], answer: "Hi! Ask me about DocInspect, Papierkram-Orakel, Content Autopilot, Essensplan or Sascha’s profile." },
];

export const FALLBACK = "Dazu finde ich keine passende Antwort. Frag mich nach einer der vier Fallakten oder schreib an kontakt@sascha-schumbera.de.";
export const FALLBACK_EN = "I couldn’t find a matching answer. Ask about one of the four case files or write to kontakt@sascha-schumbera.de.";

export const SUGGESTIONS = [
  "Was prüft DocInspect?",
  "Wie findet das Orakel seine Quellen?",
  "Wie arbeitet Content Autopilot?",
  "Wie prüft Essensplan den Warenkorb?",
];

export const SUGGESTIONS_EN = [
  "What does DocInspect check?",
  "How does the Orakel find its sources?",
  "How does Content Autopilot work?",
  "How does Essensplan verify the cart?",
];

function matchRules(rules: Rule[], input: string, fallback: string): string {
  const lower = input.toLowerCase();
  return rules.find(({ keywords }) => keywords.some((keyword) =>
    new RegExp(`\\b${keyword}\\b`, "u").test(lower)
  ))?.answer ?? fallback;
}

export function findAnswer(input: string): string {
  return matchRules(RULES, input, FALLBACK);
}

export function findAnswerEn(input: string): string {
  return matchRules(RULES_EN, input, FALLBACK_EN);
}
