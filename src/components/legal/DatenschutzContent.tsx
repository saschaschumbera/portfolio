"use client";

import Link from "next/link";

import { useLang } from "@/components/LanguageProvider";

export default function DatenschutzContent() {
  const { lang } = useLang();
  const isDE = lang === "de";

  return (
    <main className="min-h-screen px-6 pt-28 pb-20">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <p className="text-sm mb-3" style={{ color: "var(--text-3)" }}>
            {isDE ? "Rechtliche Informationen" : "Legal Information"}
          </p>
          <h1 className="font-display text-[clamp(2rem,10vw,4.5rem)] break-words mb-4">
            {isDE ? "Datenschutzerklärung" : "Privacy Policy"}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-2)" }}>
            {isDE
              ? "Informationen zur Verarbeitung personenbezogener Daten auf dieser Website gemäß DSGVO."
              : "Information about the processing of personal data on this website in accordance with the GDPR."}
          </p>
        </header>

        <section
          className="rounded-2xl p-6 sm:p-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="space-y-7 text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-2)" }}>
            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "1. Verantwortlicher" : "1. Controller"}
              </h2>
              <p>
                Sascha Schumbera
                <br />
                Schiefbahner Straße 28
                <br />
                41352 Korschenbroich
                <br />
                E-Mail: kontakt@sascha-schumbera.de
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "2. Hosting" : "2. Hosting"}
              </h2>
              <p>
                {isDE
                  ? "Diese Website wird bei ALL-INKL.COM – Neue Medien Münnich, Hauptstraße 68, 02742 Friedersdorf, Deutschland gehostet. All-Inkl verarbeitet dabei Verbindungs- und Auslieferungsdaten als Auftragsverarbeiter auf Servern in Deutschland. Rechtsgrundlage für den Betrieb der Website ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und effizienter Betrieb)."
                  : "This website is hosted by ALL-INKL.COM – Neue Medien Münnich, Hauptstraße 68, 02742 Friedersdorf, Germany. All-Inkl processes connection and delivery data as a processor on servers in Germany. The legal basis for operating the website is Art. 6(1)(f) GDPR (secure and efficient operation)."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "3. Server-Logfiles" : "3. Server Log Files"}
              </h2>
              <p>
                {isDE
                  ? "Beim Aufruf der Website werden technische Logdaten verarbeitet (z. B. IP-Adresse, Datum/Uhrzeit, angefragte URL, Statuscode, Referrer, User-Agent). Diese Daten werden zur Stabilität, Sicherheit und Missbrauchserkennung benötigt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO."
                  : "When accessing the website, technical log data is processed (e.g., IP address, date/time, requested URL, status code, referrer, user agent). This data is required for stability, security, and abuse prevention. Legal basis: Art. 6(1)(f) GDPR."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "4. Kontaktaufnahme" : "4. Contact"}
              </h2>
              <p>
                {isDE
                  ? "Bei Kontaktaufnahme per E-Mail werden die von dir übermittelten Daten zur Bearbeitung deines Anliegens verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche/vertragliche Kommunikation) oder Art. 6 Abs. 1 lit. f DSGVO."
                  : "If you contact us by email, the data you provide will be processed to handle your request. The legal basis is Art. 6(1)(b) GDPR (pre-contractual/contractual communication) or Art. 6(1)(f) GDPR."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "5. Empfänger" : "5. Recipients"}
              </h2>
              <p>
                {isDE
                  ? "Empfänger personenbezogener Daten ist der Hosting-Anbieter (All-Inkl, siehe Abschnitt 2). Eine Weitergabe erfolgt nur, soweit dies für den Betrieb und die Sicherheit der Website erforderlich ist."
                  : "The recipient of personal data is the hosting provider (All-Inkl, see section 2). Data is only shared to the extent necessary for operation and security of the website."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "6. Drittlandtransfer" : "6. Third-Country Transfer"}
              </h2>
              <p>
                {isDE
                  ? "Eine Übermittlung personenbezogener Daten in Drittländer findet nicht statt. Die Website lädt keine Inhalte von fremden Servern; auch Schriftarten und das KI-Modell des Chat-Assistenten werden von diesem Server ausgeliefert, und der Chat-Assistent läuft vollständig in deinem Browser."
                  : "Personal data is not transferred to third countries. The website does not load content from external servers; fonts and the chat assistant's AI model are served from this server, and the chat assistant runs entirely in your browser."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "7. Speicherdauer" : "7. Storage Period"}
              </h2>
              <p>
                {isDE
                  ? "Personenbezogene Daten werden nur so lange gespeichert, wie es für die jeweiligen Zwecke erforderlich ist. Kontaktdaten werden nach abschließender Bearbeitung gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen. Technische Logdaten werden regelmäßig bereinigt, sobald sie für Sicherheitszwecke nicht mehr benötigt werden."
                  : "Personal data is stored only as long as necessary for the respective purposes. Contact data is deleted after final handling unless statutory retention obligations apply. Technical log data is regularly cleared once no longer required for security purposes."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "8. Rechte betroffener Personen" : "8. Data Subject Rights"}
              </h2>
              <p>
                {isDE
                  ? "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen bestimmte Verarbeitungen. Zudem besteht ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde."
                  : "You have the right to access, rectification, erasure, restriction of processing, data portability, and to object to certain processing activities. You also have the right to lodge a complaint with a data protection supervisory authority."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "9. Widerspruchsrecht (Art. 21 DSGVO)" : "9. Right to Object (Art. 21 GDPR)"}
              </h2>
              <p>
                {isDE
                  ? "Soweit die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht, kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit Widerspruch gegen die Verarbeitung einlegen."
                  : "Where processing is based on Art. 6(1)(f) GDPR, you may object at any time for reasons arising from your particular situation."}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "10. Zuständige Aufsichtsbehörde" : "10. Supervisory Authority"}
              </h2>
              <p>
                {isDE
                  ? "Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2-4, 40213 Düsseldorf, www.ldi.nrw.de"
                  : "State Commissioner for Data Protection and Freedom of Information North Rhine-Westphalia, Kavalleriestraße 2-4, 40213 Düsseldorf, Germany, www.ldi.nrw.de"}
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-2" style={{ color: "var(--text-1)" }}>
                {isDE ? "11. Stand" : "11. Version"}
              </h2>
              <p>{isDE ? "Stand: Dezember 2026" : "Version: December 2026"}</p>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link prefetch={false}
            href="/"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
            style={{
              background: "var(--accent)",
              color: "var(--bg-base)",
            }}
          >
            {isDE ? "Zur Startseite" : "Back to Home"}
          </Link>
          <a
            href="/impressum/"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-2)",
              background: "var(--bg-card)",
            }}
          >
            {isDE ? "Zum Impressum" : "Legal Notice"}
          </a>
        </div>
      </div>
    </main>
  );
}