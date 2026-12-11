"use client";

import { ArrowLeft } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { projectRoutes } from "@/lib/projectStories";
import { t } from "@/lib/translations";

// Gemeinsamer Kopf aller vier Fallakten: Zurück, Status, Titel, Kennzahlen wie auf der Startseite, direkt danach das Demo-Video.
export default function CaseHeader({ index, lead, caption, children }: {
  index: number;
  lead?: string;
  caption?: string;
  children?: React.ReactNode;
}) {
  const { lang } = useLang();
  const de = lang === "de";
  const { id, demo } = projectRoutes[index];
  const project = t[lang].projects.featured[index];

  return (
    <header className="work-shell workflow-header">
      <a className="work-action" href={`/#file-${id}`}><ArrowLeft size={16} aria-hidden="true" />{de ? "Zur Werkschau" : "Back to the showcase"}</a>
      <p className="work-kicker">{project.status}</p>
      <h1 className="font-display section-headline">{project.title}</h1>
      <p className="workflow-subtitle">{project.subtitle}</p>
      <p className="workflow-lead">{lead ?? project.description}</p>
      {children}
      <dl className="file-metrics">
        {project.metrics.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd className="font-display">{value}</dd></div>
        ))}
      </dl>
      <figure className="workflow-video">
        <video key={`${demo}-${lang}`} controls playsInline preload="metadata"
          src={`/projects/${demo}-demo-${lang}.mp4`} poster={`/projects/${demo}-demo-${lang}.jpg`}
          aria-label={caption ?? project.demoCaption} />
        <figcaption>{caption ?? project.demoCaption}</figcaption>
      </figure>
    </header>
  );
}
