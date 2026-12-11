"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play, X } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { t } from "@/lib/translations";
import { projectRoutes } from "@/lib/projectStories";
import ProjectStage from "./ProjectStage";

function CaseFile({ index, openVideo }: { index: number; openVideo: (video: string) => void }) {
  const { lang } = useLang();
  const tx = t[lang].projects;
  const item = tx.featured[index];
  const { id, demo, github } = projectRoutes[index];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [34, 0, 0, -26]);
  const scale = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [0.96, 1, 1, 0.98]);

  return (
    <article ref={ref} id={`file-${id}`} className={`case-file file-${index}`}>
      <div className="work-shell">
        <div className="file-top">
          <span>{lang === "de" ? "FALLAKTE" : "CASE FILE"} / 0{index + 1}</span>
          <span>{item.status}</span>
        </div>
        <div className="file-grid">
          <div className="file-copy">
            <h3 className="font-display">{item.title}</h3>
            <p className="file-subtitle">{item.subtitle}</p>
            <p>{item.description}</p>
            <dl className="file-metrics">
              {item.metrics.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd className="font-display">{value}</dd></div>
              ))}
            </dl>
            <div className="work-actions">
              <a className="work-action work-action-solid" href={`/case-studies/${id}/`}>
                {tx.readCaseStudy}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {github && <a className="work-action" href={github}>{tx.viewCode}<ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          </div>
          <motion.div className="file-visual" style={{ y, scale }}>
            {demo && (
              <button className="file-video" type="button" onClick={() => openVideo(`/projects/${demo}-demo-${lang}.mp4`)}>
                <span className="file-poster">
                  {/* eslint-disable-next-line @next/next/no-img-element -- statischer Export, Poster liegt in public/ */}
                  <img src={`/projects/${demo}-demo-${lang}.jpg`} alt="" loading="lazy" width={1280} height={720} />
                  <span className="file-play" aria-hidden="true"><Play size={22} /></span>
                </span>
                <span className="file-video-text"><strong>{lang === "de" ? "Demo ansehen" : "Watch demo"}</strong><small>{item.demoCaption}</small></span>
              </button>
            )}
            <ProjectStage index={index} />
          </motion.div>
        </div>
      </div>
    </article>
  );
}

// Auf dem Handy nimmt die Player-Leiste ein Viertel der Videohöhe ein und verdeckt die eingebrannten Untertitel.
// Deshalb dort quer im Vollbild öffnen (Android: Fullscreen-API, iPhone: ohne playsInline startet der native Vollbild-Player).
const isPhone = () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px) and (pointer: coarse)").matches;

function fullscreenOnPhone(el: HTMLVideoElement | null) {
  if (!el || !isPhone() || !el.requestFullscreen) return;
  el.requestFullscreen()
    .then(() => (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.("landscape"))
    .catch(() => {});
}

export default function Projects() {
  const { lang } = useLang();
  const de = lang === "de";
  const tx = t[lang].projects;
  const dialog = useRef<HTMLDialogElement>(null);
  const [video, setVideo] = useState("");

  return (
    <section id="projects">
      <div className="file-intro">
        <div className="work-shell">
          <div className="work-section-title">
            <h2 className="font-display">{tx.heading}</h2>
            <p>{tx.subheading}</p>
          </div>
          <nav className="chapter-index" aria-label={tx.heading}>
            {projectRoutes.map(({ id }, index) => (
              <a key={id} href={`#file-${id}`}>
                <span className="font-mono">0{index + 1}</span>{tx.featured[index].title}<ArrowDown size={15} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>
      {projectRoutes.map(({ id }, index) => (
        <CaseFile key={id} index={index} openVideo={(src) => {
          setVideo(src);
          dialog.current?.showModal();
        }} />
      ))}
      <dialog ref={dialog} className="work-dialog video-dialog" aria-label={de ? "Projektvideo" : "Project video"} onClose={() => setVideo("")}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button className="dialog-close" type="button" aria-label={de ? "Video schließen" : "Close video"} onClick={() => dialog.current?.close()}><X size={20} /></button>
        {video && <video ref={fullscreenOnPhone} src={video} poster={video.replace(/\.mp4$/, ".jpg")} controls autoPlay playsInline={!isPhone()} />}
      </dialog>
    </section>
  );
}
