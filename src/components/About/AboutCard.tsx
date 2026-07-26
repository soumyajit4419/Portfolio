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
        {t("intro")}
      </p>

      <ul className="space-y-2.5 mb-6 list-none p-0">
        <li className="flex items-start gap-3 text-white/80 text-sm">
          <span>🍰</span>
          {t("hobbyCooking")}
        </li>
        <li className="flex items-start gap-3 text-white/80 text-sm">
          <span>🎮</span>
          {t("hobbyGaming")}
        </li>
        <li className="flex items-start gap-3 text-white/80 text-sm">
          <span>🎨</span>
          {t("hobbyArt")}
        </li>
      </ul>

      <blockquote className="pl-4 border-l-2 border-accent italic text-accent text-sm">
        &quot;{t("quote")}&quot;
        <footer className="text-white/40 not-italic mt-1 text-xs">{t("quoteAuthor")}</footer>
      </blockquote>
    </div>
  );
};

export default AboutCard;
