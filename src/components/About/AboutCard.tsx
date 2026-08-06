import React from "react";
import { useTranslations } from "next-intl";

const AboutCard: React.FC = () => {
  const t = useTranslations("AboutCard");

  return (
    <div className="text-white">
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="chip">{t("chipLocation")}</span>
        <span className="chip">{t("chipRole")}</span>
        <span className="chip">{t("chipEducation")}</span>
      </div>

      <p className="text-white/80 text-[15px] leading-relaxed mb-4">
        {t("paragraph1")}
      </p>

      <p className="text-white/80 text-[15px] leading-relaxed mb-6">
        {t("paragraph2")}
      </p>

      <blockquote className="pl-4 border-l-2 border-accent italic text-accent text-sm">
        &quot;{t("quote")}&quot;
        <footer className="text-white/40 not-italic mt-1 text-xs">{t("quoteAuthor")}</footer>
      </blockquote>
    </div>
  );
};

export default AboutCard;
