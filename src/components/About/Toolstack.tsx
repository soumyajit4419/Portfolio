import React from "react";
import { getTranslations } from "next-intl/server";

const tools = [
  { label: "Google Chrome", icon: <img src="/assets/TechIcons/Google Chrome.svg" className="h-4 w-4" alt="" /> },
  { label: "VS Code",        icon: <img src="/assets/TechIcons/vscode.svg" className="h-4 w-4" alt="" /> },
  { label: "IntelliJ IDEA",  icon: <img src="/assets/TechIcons/intellij-idea.svg" className="h-4 w-4" alt="" /> },
  { label: "Docker",         icon: <img src="/assets/TechIcons/Docker.svg" className="h-4 w-4" alt="" /> },
  { label: "Postman",        icon: <img src="/assets/TechIcons/Postman.svg" className="h-4 w-4" alt="" /> },
];

const Toolstack: React.FC = async () => {
  const t = await getTranslations("Toolstack");

  return (
    <section className="pb-16 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
        {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
      </h2>
      <div className="flex flex-wrap justify-center gap-3">
        {tools.map(({ label, icon }) => (
          <span key={label} className="chip text-white/90">
            {icon}
            {label}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Toolstack;
