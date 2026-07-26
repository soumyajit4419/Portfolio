"use client";

import { useMemo, useState } from "react";
import { toGallifreyanText } from "@/lib/gallifreyan";

interface GallifreyanTranslatorProps {
  heading?: boolean;
}

export default function GallifreyanTranslator({ heading = true }: GallifreyanTranslatorProps) {
  const [input, setInput] = useState("");

  const { text, unsupportedChars } = useMemo(() => toGallifreyanText(input), [input]);

  return (
    <div>
      {heading && (
        <div className="text-center mb-10 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">Projeto</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            Tradutor <span className="text-gradient">Gallifreyan</span>
          </h1>
          <p className="mt-3 text-sm text-white/60 max-w-xl mx-auto">
            Digite um texto abaixo para ver como ele fica escrito com a fonte
            Linear Gallifreyan.
          </p>
        </div>
      )}

      <div className="fade-up">
        <label htmlFor="gallifreyan-input" className="block text-sm text-white/70 mb-2">
          Texto em português/inglês
        </label>
        <textarea
          id="gallifreyan-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          placeholder="Digite algo..."
          className="w-full rounded-xl border border-accent/30 bg-white/5 p-4 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/60 resize-none"
        />

        {unsupportedChars.length > 0 && (
          <p className="mt-2 text-xs text-yellow-400/90">
            Caracteres sem símbolo correspondente foram ignorados:{" "}
            {unsupportedChars.map((c) => (c === " " ? "␣" : c)).join(" ")}
          </p>
        )}

        <div className="mt-8">
          <p className="text-sm text-white/70 mb-2">Resultado</p>
          <div className="min-h-[120px] rounded-2xl border border-accent/30 bg-accent/5 p-6 flex items-center">
            <p
              className="font-[family-name:var(--font-gallifreyan)] text-3xl md:text-4xl break-words text-accent"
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
