export const INTENT_QUESTIONS: Record<string, string[]> = {
  docinspect: ["Wie prüft DocInspect eine Gehaltsabrechnung?", "Welche Testdaten nutzt die Abrechnungsprüfung?", "Wie werden manipulierte Beträge erkannt?"],
  orakel: ["Wie findet das Orakel seine Quellen?", "Welche Teile der Wissenssuche laufen lokal?", "Wie kann ich die Antwort im Dokument nachlesen?"],
  autopilot: ["Wie arbeitet Content Autopilot?", "Welche Plattformen bedient die Video-Pipeline?", "Was passiert mit unklaren Veröffentlichungen?", "Wozu dient das Auftragsbuch?"],
  essensplan: ["Wie prüft Essensplan den Warenkorb?", "Kann man Rezepte aus Fotos importieren?", "Wie wird die Einkaufsliste mit Picnic abgeglichen?"],
  glanzstück: ["Was ist Glanzstück Media?", "Welche Kundenprojekte sind zu sehen?"],
  projekte: ["Welche privaten Projekte zeigt Sascha?", "Was sehe ich in der Werkschau?"],
  hintergrund: ["Was ist Saschas beruflicher Werdegang?", "Was studiert Sascha?"],
  werkzeuge: ["Welche Werkzeuge verwendet Sascha?", "Wie ist der Assistent gebaut?"],
  kontakt: ["Wie erreiche ich Sascha?", "Wie lautet die E-Mail-Adresse?"],
  hallo: ["Hallo", "Was kann ich fragen?"],
};

export const INTENT_QUESTIONS_EN: Record<string, string[]> = {
  docinspect: ["How does DocInspect check a payslip?", "Which test data does it use?", "How does it flag incorrect net pay?"],
  orakel: ["How does the Orakel find its sources?", "Which parts of document search run locally?", "How can I verify an answer in the original document?"],
  autopilot: ["How does Content Autopilot work?", "Which platforms does the video pipeline serve?", "What happens if publishing cannot be confirmed?", "What does the job ledger do?"],
  essensplan: ["How does Essensplan verify the cart?", "Can I import a recipe from a photo?", "How are shopping list items matched to Picnic products?"],
  glanzstück: ["What is Glanzstück Media?", "Which client projects are showcased?"],
  projects: ["Which private projects does Sascha showcase?", "What can I see in the portfolio?"],
  background: ["What is Sascha’s background?", "What does he study?"],
  tools: ["Which tools does Sascha use?", "How is the assistant built?"],
  contact: ["How can I reach Sascha?", "What is his email address?"],
  hello: ["Hello", "What can I ask?"],
};
