"use client";

import React from "react";
import { useTranslations } from "next-intl";
import GitHubCalendar from "react-github-calendar";

const Github: React.FC = () => {
  const t = useTranslations("Github");

  return (
    <div className="flex flex-wrap justify-center pb-8 text-white">
      <div className="w-full text-center mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
        <h2 className="text-3xl md:text-4xl font-bold">
          {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
        </h2>
      </div>
      <GitHubCalendar
        username="Pelezi"
        blockSize={30}
        blockMargin={10}
        blockRadius={10}
        fontSize={20}
        colorScheme="dark"
        theme={{
          dark: ["#1e1b4b", "#3730a3", "#4338ca", "#4f46e5", "#6366f1"],
        }}
      />
    </div>
  );
};

export default Github;
