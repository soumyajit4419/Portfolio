import { Link } from "@/i18n/navigation";
import GallifreyanTranslator from "@/components/Gallifreyan/GallifreyanTranslator";
import GallifreyanAnki from "@/components/Gallifreyan/GallifreyanAnki";

export default function GallifreyanPage() {
  return (
    <div className="relative pt-[150px] pb-16 text-white w-full">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 fade-up">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-3">Projeto</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            O que é <span className="text-gradient">Gallifreyan</span>?
          </h1>
        </div>

        <div className="space-y-6 text-white/80 leading-relaxed fade-up">
          <p>
            Gallifreyan é o sistema de escrita fictício do planeta natal do Doctor,
            na série de TV <em>Doctor Who</em>. Na ficção, é um alfabeto circular
            complexo, onde palavras inteiras são desenhadas dentro de círculos.
          </p>
          <p>
            A versão usada aqui é o{" "}
            <strong className="text-white">Linear Gallifreyan</strong>, uma
            variação criada por fãs que simplifica o alfabeto circular original
            em um conjunto de símbolos lineares — um símbolo para cada letra,
            escritos em sequência como qualquer alfabeto latino. Isso torna
            possível &quot;traduzir&quot; texto normal para Gallifreyan apenas
            trocando a fonte usada para exibi-lo.
          </p>
          <p>
            Como ler: cada letra do alfabeto latino (A-Z), cada dígito (0-9) e
            alguns sinais de pontuação têm um símbolo correspondente na fonte.
            Não existe uma regra fonética diferente para ler — é uma
            substituição direta, letra por letra, então basta reconhecer a
            forma de cada símbolo.
          </p>

          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
            <p className="text-sm text-white/70">
              Fonte usada:{" "}
              <span className="text-white">Linear Gallifreyan V3</span>{" "}
              (arquivo local, ver <code className="text-accent/90">public/assets/gallifreyan</code>).
              Todos os créditos de design do alfabeto pertencem à comunidade de
              fãs que desenvolveu o sistema Linear Gallifreyan a partir do
              trabalho original de Loren Sherman para a BBC/Doctor Who.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-10 fade-up">
          <a
            href="#translator"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline"
          >
            Ir para o tradutor
          </a>
          <a
            href="#anki"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent/15 text-accent border border-accent/40 hover:bg-accent/25 text-sm transition-all no-underline"
          >
            Ir para o deck de Anki
          </a>
        </div>

        {/* Translator section (also available standalone at /project/gallifreyan/translator) */}
        <section id="translator" className="mt-20 pt-4 scroll-mt-28">
          <GallifreyanTranslator />
          <div className="mt-4 text-center">
            <Link href="/project/gallifreyan/translator" className="text-xs text-white/40 hover:text-accent underline underline-offset-4">
              Abrir tradutor em uma página dedicada
            </Link>
          </div>
        </section>

        {/* Anki deck section (also available standalone at /project/gallifreyan/anki) */}
        <section id="anki" className="mt-20 pt-4 scroll-mt-28">
          <GallifreyanAnki />
          <div className="mt-4 text-center">
            <Link href="/project/gallifreyan/anki" className="text-xs text-white/40 hover:text-accent underline underline-offset-4">
              Abrir página dedicada do deck de Anki
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
