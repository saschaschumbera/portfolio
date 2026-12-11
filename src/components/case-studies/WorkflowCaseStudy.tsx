"use client";

import { useLang } from "@/components/LanguageProvider";
import ProjectStage from "@/components/ProjectStage";
import CaseHeader from "./CaseHeader";
import { newCaseStudies, projectRoutes } from "@/lib/projectStories";

export default function WorkflowCaseStudy({ id }: { id: "tiktok-autopilot" | "essensplan" }) {
  const { lang } = useLang();
  const index = projectRoutes.findIndex((project) => project.id === id);

  return (
    <article className="workflow-case">
      <CaseHeader index={index} />
      <div className="work-shell workflow-body">
        <ProjectStage index={index} />
        <ol className="workflow-notes">
          {newCaseStudies[lang][id].map(({ title, text }, i) => (
            <li key={title}>
              <span className="work-kicker">0{i + 1}</span>
              <div><h2 className="font-display">{title}</h2><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
