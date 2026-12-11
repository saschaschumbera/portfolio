export const projectRoutes = [
  { id: "docinspect", demo: "docinspect", github: "https://github.com/saschaschumbera/docinspect" },
  { id: "papierkram-orakel", demo: "papierkram", github: "https://github.com/saschaschumbera/papierkram-orakel" },
  { id: "tiktok-autopilot", demo: "tiktok", github: null },
  { id: "essensplan", demo: "essensplan", github: null },
] as const;

export const projectStories = {
  de: [
    {
      label: "Dokumentenprüfung",
      title: "Eine Zahl unter Verdacht.",
      steps: [
        { name: "Original", title: "Gehaltsabrechnung", detail: "Auf dem Beleg stehen 2.860 € netto. Das Beispiel zeigt eine synthetische Abrechnung." },
        { name: "Auslesen", title: "Drei Beträge, ein Beleg", detail: "Die Auslese ordnet Brutto, Abzüge und Netto den jeweiligen Feldern im Dokument zu." },
        { name: "Nachrechnen", title: "Differenz: 300 €", detail: "3.400 € brutto minus 840 € Abzüge ergeben 2.560 €. Die eingetragene Netto-Zahl weicht ab." },
      ],
    },
    {
      label: "Wissenssuche",
      title: "Jede Antwort hat eine Fundstelle.",
      steps: [
        { name: "Frage", title: "Wie entkalke ich die Maschine?", detail: "Das Orakel sucht in der passenden Dokumentensammlung." },
        { name: "Fundstelle", title: "Handbuch.pdf · S. 12", detail: "Die lokale Suche findet die Anleitung zur Pflege und gewichtet die passenden Textstellen." },
        { name: "Antwort", title: "Entkalkungsprogramm starten.", detail: "Die Antwort verweist auf Handbuch.pdf, Seite 12. So lässt sich der Wortlaut im Dokument nachlesen." },
      ],
    },
    {
      label: "Betrieb & Automation",
      title: "Vier Spuren, ein Auftragsbuch.",
      steps: [
        { name: "Steuerung", title: "Termine eintragen", detail: "Der Dispatcher prüft Termine und Reservebedarf. Aufträge landen im SQLite-Auftragsbuch." },
        { name: "Erzeugung", title: "Video produzieren", detail: "Ein getrenntes Baulos erzeugt das Video. Ressourcensperren schützen gemeinsam genutzte Programme und Dateien." },
        { name: "Lauf", title: "Veröffentlichung prüfen", detail: "Der Upload läuft getrennt. Unklare Veröffentlichungen bleiben im Auftragsbuch zur Prüfung sichtbar." },
        { name: "System", title: "Bestand abgleichen", detail: "reconcile gleicht den Bestand ab. doctor prüft, ob deklarierte Pfade, Programme und Betriebszustand zusammenpassen." },
      ],
    },
    {
      label: "Planung & Einkauf",
      title: "Vom Rezept bis zur Warenkorbprüfung.",
      steps: [
        { name: "Rezept", title: "Zitronenpasta", detail: "Ein Hintergrund-Worker übernimmt ein Rezept aus Link, Video, Foto oder Idee." },
        { name: "Wochenplan", title: "Frisches kommt zuerst", detail: "Die Haltbarkeit der Zutaten hilft beim Einsortieren. Gerichte lassen sich anschließend manuell verschieben." },
        { name: "Vorrat", title: "Olivenöl noch da?", detail: "Die App schlägt typische Vorräte vor. Frühere Käufe liefern Hinweise, der Haushalt entscheidet." },
        { name: "Abgleich", title: "Zutaten werden zu Produkten", detail: "Die Produktauswahl berücksichtigt frühere Käufe. Der Suchcache hält Treffer sieben Tage vor." },
        { name: "Nachprüfung", title: "2 bestätigt · 1 fehlt", detail: "Die App liest den Warenkorb nach 2 Sekunden erneut und schaut bei fehlenden Artikeln nach 5 Sekunden noch einmal nach." },
      ],
    },
  ],
  en: [
    {
      label: "Document checks",
      title: "One number under scrutiny.",
      steps: [
        { name: "Original", title: "Payslip", detail: "The slip shows €2,860 in net pay. This example uses a synthetic payslip." },
        { name: "Extract", title: "Three amounts, one document", detail: "Extraction maps gross pay, deductions and net pay to their fields in the document." },
        { name: "Recalculate", title: "Difference: €300", detail: "Gross pay of €3,400 minus €840 in deductions is €2,560. The net pay printed on the slip differs." },
      ],
    },
    {
      label: "Document search",
      title: "Every answer points to a source.",
      steps: [
        { name: "Question", title: "How do I descale the machine?", detail: "The assistant searches the relevant document collection." },
        { name: "Source", title: "Manual.pdf · p. 12", detail: "Local search finds the maintenance instructions and ranks the relevant passages." },
        { name: "Answer", title: "Start the descaling program.", detail: "The answer cites Manual.pdf, page 12. Readers can check the original wording themselves." },
      ],
    },
    {
      label: "Operations & automation",
      title: "Four lanes, one job ledger.",
      steps: [
        { name: "Dispatch", title: "Schedule jobs", detail: "The dispatcher checks deadlines and inventory. Jobs are recorded in the SQLite ledger." },
        { name: "Build", title: "Produce a video", detail: "A separate worker builds the video. Resource locks protect shared programs and files." },
        { name: "Upload", title: "Verify publication", detail: "Uploads run separately. Ambiguous publication outcomes stay visible in the ledger for review." },
        { name: "System", title: "Reconcile inventory", detail: "reconcile checks inventory against the ledger. doctor checks declared paths, tools and operating state against reality." },
      ],
    },
    {
      label: "Planning & shopping",
      title: "From recipe to cart verification.",
      steps: [
        { name: "Recipe", title: "Lemon pasta", detail: "A background worker imports a recipe from a link, video, photo or idea." },
        { name: "Week plan", title: "Fresh ingredients first", detail: "Ingredient shelf life guides placement. Meals can then be moved by hand." },
        { name: "Pantry", title: "Any olive oil left?", detail: "The app suggests pantry staples. Past purchases offer clues and the household decides." },
        { name: "Match", title: "Match ingredients to products", detail: "Product selection takes past purchases into account. Search results are cached for seven days." },
        { name: "Verify", title: "2 confirmed · 1 missing", detail: "The app rereads the cart after 2 seconds and checks again after 5 seconds if items are missing." },
      ],
    },
  ],
};

export const newCaseStudies = {
  de: {
    "tiktok-autopilot": [
      { title: "Ein Auftragsbuch für den Betrieb", text: "SQLite hält Aufträge, Produktionen, Veröffentlichungen und Ressourcensperren zusammen. Die Steuerung plant, die Erzeugung baut, die Lauf-Spur lädt hoch, die System-Spur recherchiert und kontrolliert. Lange Render oder Uploads blockieren die Steuerung dadurch nicht." },
      { title: "Sechs Kanäle, drei Plattformen", text: "Die Pipeline bedient sechs Kanäle. TikTok, Instagram Reels und YouTube (Shorts und Longform) sind angebunden und werden automatisch bespielt. Beim Umbau am 24. November 2026 wurden fünf Content-Spuren auf neue Formate umgestellt; im Dezember kam ein sechster Kanal mit 3D-Comedy-Folgen dazu. Stand 11. Dezember 2026: 563 Tests bestanden, doctor meldet null Fehler." },
      { title: "Reichweite", text: "Stand 11. Dezember 2026 haben die zehn Konten zusammen 15.572 Follower und Abos und 7.513 veröffentlichte Inhalte. Dieselbe Person kann mehreren Konten folgen. Aufrufe: 5,57 Millionen auf TikTok im erfassten Studio-Zeitraum, 565.337 auf YouTube seit Kanalstart und 506.281 auf Instagram in den letzten 90 Tagen. Die Zeiträume unterscheiden sich, deshalb steht hier keine Summe." },
      { title: "Qualität vor Veröffentlichung", text: "Whisper small transkribiert die Sprachausgabe. Deterministische Regeln prüfen die Aussprache. Nach höchstens fünf Versuchen endet ein fehlerhafter Bau. Skripte schreiben drei Sprachmodell-Anbieter reihum, und geprüft wird nie vom Autor. Der modulare HyperFrames-Builder mit rig.js brauchte beim Geldnerd-Format laut Umbauprotokoll rund 50 Sekunden statt rund einer Stunde." },
      { title: "Unklare Fälle bleiben sichtbar", text: "reconcile gleicht den Bestand mit dem Auftragsbuch ab. doctor prüft die Betriebsdeklaration. Im lokalen Dashboard lassen sich offene Fälle prüfen und Codex-Sitzungen für einen Eingriff später fortsetzen." },
    ],
    essensplan: [
      { title: "Die App gehört ins Heimnetz", text: "Flask, Waitress, SQLite und serverseitiges Jinja laufen auf einem Rechner im Heim-WLAN. mDNS macht essensplan.local auffindbar. Die App hat kein Login und speichert ihre Daten lokal. Ein lauschender Port 443 weist versehentliche HTTPS-Versuche schnell ab, damit Mobilgeräte weniger lange auf HTTP warten." },
      { title: "Aus einer Idee wird ein Wochenplan", text: "Ein Hintergrund-Worker importiert Links, Videos, Fotos und Ideen. Bei Videoquellen nutzt der Import unter anderem yt-dlp. Neue Gerichte lassen sich nach Verderblichkeit einordnen, danach per Drag & Drop verschieben. Ein Verlauf zeigt frühere Gerichte." },
      { title: "Vorrat und Produktwahl bleiben prüfbar", text: "Die KI schlägt Picnic-Produkte anhand früherer Käufe vor und markiert wahrscheinliche Vorräte. Die Suche nutzt einen Sieben-Tage-Cache und höchstens zwei gleichzeitige Anfragen. Import und Picnic-Anbindung benötigen Internetzugang." },
      { title: "Ein Eintrag ist erst nach der Kontrolle bestätigt", text: "Nach dem Übertragen liest die App den Warenkorb erneut. Fehlt etwas, schaut sie nach einer weiteren Wartezeit noch einmal nach. Fehlende, teilweise bestätigte und ungeklärte Mengen sind in der Rückmeldung getrennt sichtbar." },
    ],
  },
  en: {
    "tiktok-autopilot": [
      { title: "A ledger for production", text: "SQLite tracks jobs, builds, publications and resource locks. Separate lanes handle scheduling, building, uploads, and system checks or research. Long renders and uploads leave the dispatcher free to schedule work." },
      { title: "Six channels, three platforms", text: "The pipeline serves six channels. TikTok, Instagram Reels and YouTube (Shorts and long-form) are connected and published to automatically. The November 24, 2026 overhaul moved five content tracks to new formats; a sixth channel with 3D comedy episodes followed in December. As of December 11, 2026: 563 passing tests and zero doctor errors." },
      { title: "Reach", text: "As of December 11, 2026, the ten accounts have 15,572 followers and subscribers combined and 7,513 published posts. One person may follow several accounts. Views: 5.57 million on TikTok in the tracked Studio period, 565,337 on YouTube since channel launch, and 506,281 on Instagram in the last 90 days. The periods differ, so there is no total." },
      { title: "A quality gate before publishing", text: "Whisper small transcribes the generated voiceover. Deterministic rules check pronunciation and stop a failing build after at most five attempts. Three language-model providers take turns writing scripts, and the reviewer is never the author. The overhaul notes report about 50 seconds for the Geldnerd format with the modular HyperFrames and rig.js builder, down from about an hour." },
      { title: "Ambiguous outcomes stay visible", text: "reconcile checks inventory against the ledger. doctor checks the declared setup. The local dashboard lets an operator review pending cases and resume Codex intervention sessions later." },
    ],
    essensplan: [
      { title: "An app on the home network", text: "Flask, Waitress, SQLite and server-rendered Jinja run on a computer on the home network. mDNS makes essensplan.local discoverable. The app has no login and stores its data locally. Port 443 quickly rejects accidental HTTPS connections, shortening the wait before a phone falls back to HTTP." },
      { title: "From an idea to a week of meals", text: "A background worker imports links, videos, photos and ideas. Video imports use tools including yt-dlp. Meals can be ordered by ingredient shelf life and moved by drag and drop. A history shows previous meals." },
      { title: "Review pantry and product matches", text: "AI suggests Picnic products using past purchases and flags likely pantry staples. Search results are cached for seven days and requests run at most two at a time. Imports and the Picnic integration require internet access." },
      { title: "The cart confirms the transfer", text: "After transfer the app reads the cart again. A second check follows if anything is missing. The report distinguishes missing items, partial quantities and items whose quantities could not be verified." },
    ],
  },
};
