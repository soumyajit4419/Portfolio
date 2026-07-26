import React from "react";
import { getTranslations } from "next-intl/server";
import ExperienceTimeline from "./ExperienceTimeline";

const Experience: React.FC = async () => {
  const t = await getTranslations("Experience");

  return (
    <div className="relative pt-[150px] pb-16 text-white w-full">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
          </h1>
          <p className="mt-3 text-sm text-white/60">
            {t("subtitle")}
          </p>
        </div>
        <ExperienceTimeline />
      </div>
    </div>
  );
};

export default Experience;
