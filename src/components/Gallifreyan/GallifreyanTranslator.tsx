"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { toGallifreyanText } from "@/lib/gallifreyan";

interface GallifreyanTranslatorProps {
  heading?: boolean;
}

export default function GallifreyanTranslator({ heading = true }: GallifreyanTranslatorProps) {
  const t = useTranslations("GallifreyanTranslator");
  const [input, setInput] = useState("");

  const { text, unsupportedChars } = useMemo(() => toGallifreyanText(input), [input]);

  return (
    <div>
      {heading && (
        <div className="text-center mb-10 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
          </h1>
          <p className="mt-3 text-sm text-white/60 max-w-xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
      )}

      <div className="fade-up">
        <label htmlFor="gallifreyan-input" className="block text-sm text-white/70 mb-2">
          {t("inputLabel")}
        </label>
        <textarea
          id="gallifreyan-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          placeholder={t("placeholder")}
          className="w-full rounded-xl border border-accent/30 bg-white/5 p-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/60 resize-none"
        />

        {unsupportedChars.length > 0 && (
          <p className="mt-2 text-xs text-yellow-400/90">
            {t("unsupportedWarning")}{" "}
            {unsupportedChars.map((c) => (c === " " ? "␣" : c)).join(" ")}
          </p>
        )}

        <div className="mt-8">
          <p className="text-sm text-white/70 mb-2">{t("resultLabel")}</p>
          <div className="min-h-[120px] w-full max-w-full rounded-2xl border border-accent/30 bg-accent/5 p-6 flex items-center overflow-hidden">
            <p
              className="font-[family-name:var(--font-gallifreyan)] text-3xl md:text-4xl text-accent w-full min-w-0 break-all whitespace-pre-wrap"
              aria-label={text || undefined}
            >
              {text || " "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
