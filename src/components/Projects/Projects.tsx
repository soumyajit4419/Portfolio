import React from "react";
import { getLocale, getTranslations } from "next-intl/server";
import ProjectCard from "./ProjectCards";
import projectsPtBR from "../../data/projects.pt-BR.json";
import projectsEn from "../../data/projects.en.json";

const imageMap: Record<string, string> = {
  leaf: "/assets/Projects/leaf.png",
  editor: "/assets/Projects/codeEditor.png",
  chatify: "/assets/Projects/chatify.png",
  bitsOfCode: "/assets/Projects/blog.png",
  gallifreyan: "/assets/Projects/gallifreyan.svg",
};

const dataByLocale = {
  "pt-BR": projectsPtBR,
  en: projectsEn,
} as const;

const Projects: React.FC = async () => {
  const locale = await getLocale();
  const t = await getTranslations("Projects");
  const projectsData = dataByLocale[locale as keyof typeof dataByLocale] ?? projectsPtBR;
  const projects = projectsData.map((p) => ({ ...p, imgPath: imageMap[p.imgKey] }));

  return (
    <div className="relative w-full pt-[150px] pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
          </h1>
          <p className="mt-3 text-sm text-white/60 max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div key={p.title} className="fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <ProjectCard
                imgPath={p.imgPath}
                isBlog={false}
                title={p.title}
                description={p.description}
                demoLink={"demoLink" in p ? p.demoLink : undefined}
                ghLink={"ghLink" in p ? p.ghLink : undefined}
                internalLink={"internalLink" in p ? p.internalLink : undefined}
                tags={p.tags}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
