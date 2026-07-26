import { getTranslations } from "next-intl/server";

const ANKI_DECK_PATH = "/assets/gallifreyan/gallifreyan-deck.apkg";

interface GallifreyanAnkiProps {
  heading?: boolean;
}

export default async function GallifreyanAnki({ heading = true }: GallifreyanAnkiProps) {
  const t = await getTranslations("GallifreyanAnki");

  return (
    <div className="text-center">
      {heading && (
        <>
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3 fade-up">{t("label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 fade-up">
            {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
          </h1>
        </>
      )}
      <p className="text-white/70 max-w-xl mx-auto mb-10 fade-up">
        {t.rich("description", {
          ankiLink: (chunks) => (
            <a
              href="https://apps.ankiweb.net/"
              target="_blank"
              rel="noreferrer"
              className="text-accent underline underline-offset-4"
            >
              {chunks}
            </a>
          ),
        })}
      </p>

      <a
        href={ANKI_DECK_PATH}
        download
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline fade-up"
      >
        {t("downloadButton")}
      </a>

      <p className="mt-4 text-xs text-white/40 fade-up">
        {t("comingSoon")}
      </p>
    </div>
  );
}
