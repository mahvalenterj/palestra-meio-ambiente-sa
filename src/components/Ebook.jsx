import { EBOOK, LINKS } from "../config.js";
import { Button, Eyebrow, H2, Paragraph } from "./ui.jsx";

export default function Ebook() {
  return (
    <section
      id="ebook"
      className="mt-[clamp(48px,8vw,90px)] grid grid-cols-[auto_1fr] items-center gap-[clamp(24px,4vw,48px)] rounded-2xl border-2 border-dashed border-borda p-[clamp(24px,4vw,44px)] max-[700px]:grid-cols-1"
    >
      <div
        aria-hidden="true"
        className="mx-auto flex h-52 w-40 flex-col justify-between rounded-lg bg-link p-4 text-white shadow-[8px_10px_0_0_rgba(32,54,44,.18)]"
      >
        <span className="text-[10px] tracking-widest uppercase opacity-80">E-book grátis</span>
        <span className="font-serif text-xl leading-tight">{EBOOK.titulo}</span>
        <span className="text-[10px] opacity-80">Marianna Valente</span>
      </div>
      <div>
        <Eyebrow>Presente para você</Eyebrow>
        <H2>{EBOOK.titulo}</H2>
        <Paragraph>{EBOOK.subtitulo} Leia antes da palestra e chegue com perguntas.</Paragraph>
        <Button href={LINKS.ebook} variant="outline" download>
          Baixar e-book grátis
        </Button>
      </div>
    </section>
  );
}
