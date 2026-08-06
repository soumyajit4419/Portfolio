"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import GitHubCalendar from "react-github-calendar";

const WEEKS = 53;
const BASE_BLOCK_SIZE = 30;
const BASE_BLOCK_MARGIN = 10;
const BASE_FONT_SIZE = 20;
const BLOCK_MARGIN_RATIO = BASE_BLOCK_MARGIN / BASE_BLOCK_SIZE;
const WEEKDAY_LABEL_ALLOWANCE = 30;

const Github: React.FC = () => {
  const t = useTranslations("Github");
  const containerRef = useRef<HTMLDivElement>(null);
  const [blockSize, setBlockSize] = useState(BASE_BLOCK_SIZE);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateBlockSize = () => {
      const availableWidth = container.clientWidth - WEEKDAY_LABEL_ALLOWANCE;
      const maxBlockSize = availableWidth / (WEEKS + (WEEKS - 1) * BLOCK_MARGIN_RATIO);
      const next = Math.max(4, Math.min(BASE_BLOCK_SIZE, Math.floor(maxBlockSize)));
      setBlockSize((prev) => (prev === next ? prev : next));
    };

    updateBlockSize();
    const observer = new ResizeObserver(updateBlockSize);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const blockMargin = Math.max(2, Math.round(blockSize * BLOCK_MARGIN_RATIO));
  const fontSize = Math.max(10, Math.round((blockSize / BASE_BLOCK_SIZE) * BASE_FONT_SIZE));

  return (
    <div className="flex flex-wrap justify-center pb-8 text-white w-full">
      <div className="w-full text-center mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
        <h2 className="text-3xl md:text-4xl font-bold">
          {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
        </h2>
      </div>
      <div ref={containerRef} className="w-full flex justify-center overflow-hidden">
        <GitHubCalendar
          username="Pelezi"
          blockSize={blockSize}
          blockMargin={blockMargin}
          blockRadius={Math.max(2, Math.round(blockSize / 3))}
          fontSize={fontSize}
          colorScheme="dark"
          theme={{
            dark: ["#1e1b4b", "#3730a3", "#4338ca", "#4f46e5", "#6366f1"],
          }}
        />
      </div>
    </div>
  );
};

export default Github;
