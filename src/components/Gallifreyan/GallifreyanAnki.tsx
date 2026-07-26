const ANKI_DECK_PATH = "/assets/gallifreyan/gallifreyan-deck.apkg";

interface GallifreyanAnkiProps {
  heading?: boolean;
}

export default function GallifreyanAnki({ heading = true }: GallifreyanAnkiProps) {
  return (
    <div className="text-center">
      {heading && (
        <>
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3 fade-up">Projeto</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 fade-up">
            Deck de <span className="text-gradient">Anki</span>
          </h1>
        </>
      )}
      <p className="text-white/70 max-w-xl mx-auto mb-10 fade-up">
        Baixe um deck pronto para o{" "}
        <a
          href="https://apps.ankiweb.net/"
          target="_blank"
          rel="noreferrer"
          className="text-accent underline underline-offset-4"
        >
          Anki
        </a>{" "}
        com o alfabeto Gallifreyan e algumas palavras comuns, para praticar a
        leitura e memorização dos símbolos.
      </p>

      <a
        href={ANKI_DECK_PATH}
        download
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline fade-up"
      >
        Baixar deck (.apkg)
      </a>

      <p className="mt-4 text-xs text-white/40 fade-up">
        Em breve — o arquivo do deck ainda está sendo preparado.
      </p>
    </div>
  );
}
