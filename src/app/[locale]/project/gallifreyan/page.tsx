import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import GallifreyanTranslator from "@/components/Gallifreyan/GallifreyanTranslator";
import GallifreyanAnki from "@/components/Gallifreyan/GallifreyanAnki";

export default async function GallifreyanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("GallifreyanPage");

  const shermanLink = (chunks: ReactNode) => (
    <a
      href="https://shermansplanet.com/gallifreyan/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline underline-offset-4 hover:text-accent/80"
    >
      {chunks}
    </a>
  );

  const nihilLink = (chunks: ReactNode) => (
    <a
      href="https://www.reddit.com/r/gallifreyan/comments/1tu1bq0/i_published_two_fonts_on_itchio/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline underline-offset-4 hover:text-accent/80"
    >
      {chunks}
    </a>
  );

  return (
    <div className="relative pt-[150px] pb-16 text-white w-full">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">{t("label")}</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
          </h1>
        </div>

        <div className="space-y-6 text-white/80 leading-relaxed fade-up">
          <p>{t.rich("paragraph1", { em: (chunks) => <em>{chunks}</em> })}</p>
          <p>
            {t.rich("paragraph1b", {
              strong: (chunks) => <strong className="text-white">{chunks}</strong>,
              shermanLink,
            })}
          </p>
          <p>
            {t.rich("paragraph2", {
              strong: (chunks) => <strong className="text-white">{chunks}</strong>,
              nihilLink,
            })}
          </p>
          <p>{t("paragraph3")}</p>

          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
            <p className="text-sm text-white/70">
              {t.rich("fontNote", {
                strong: (chunks) => <span className="text-white">{chunks}</span>,
                shermanLink,
                nihilLink,
              })}
            </p>
            <a
              href="/assets/gallifreyan/Linear_Gallifreyan_V3.ttf"
              download
              data-umami-event="gallifreyan-font-download"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-xs transition-all no-underline"
            >
              {t("downloadFont")}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-10 fade-up">
          <a
            href="#translator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline"
          >
            {t("goToTranslator")}
          </a>
          <a
            href="#anki"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline"
          >
            {t("goToAnki")}
          </a>
        </div>

        {/* Translator section (also available standalone at /project/gallifreyan/translator) */}
        <section id="translator" className="mt-20 pt-4 scroll-mt-28">
          <GallifreyanTranslator />
          <div className="mt-4 text-center">
            <Link href="/project/gallifreyan/translator" className="text-xs text-white/40 hover:text-accent underline underline-offset-4">
              {t("openTranslatorDedicated")}
            </Link>
          </div>
        </section>

        {/* Anki deck section (also available standalone at /project/gallifreyan/anki) */}
        <section id="anki" className="mt-20 pt-4 scroll-mt-28">
          <GallifreyanAnki />
          <div className="mt-4 text-center">
            <Link href="/project/gallifreyan/anki" className="text-xs text-white/40 hover:text-accent underline underline-offset-4">
              {t("openAnkiDedicated")}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
