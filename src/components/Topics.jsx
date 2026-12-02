import { Eyebrow, H2, Paragraph } from "./ui.jsx";

const topics = [
  {
    letra: "E",
    title: "Ambiental",
    text: "Resíduos, clima e emissões com dados e resultados.",
  },
  {
    letra: "S",
    title: "Social",
    text: "Trabalho digno, inclusão produtiva e autonomia na cadeia da reciclagem.",
  },
  {
    letra: "G",
    title: "Governança",
    text: "Transparência, indicadores e valor para o negócio.",
  },
];

export default function Topics() {
  return (
    <section id="pilares" aria-label="Temas da palestra" className="mt-[clamp(48px,8vw,90px)]">
      <Eyebrow>O que a sua plateia leva</Eyebrow>
      <H2>Os três pilares do ESG, medidos com dados</H2>
      <div className="mt-8 grid grid-cols-3 gap-6 max-[700px]:grid-cols-1">
        {topics.map(({ letra, title, text }) => (
          <article key={title} className="border-t-2 border-borda pt-3.5">
            <span className="font-serif text-4xl text-destaque/40">{letra}</span>
            <h3 className="my-[.3em] font-serif text-[1.55rem] leading-[1.08] font-bold">
              {title}
            </h3>
            <Paragraph>{text}</Paragraph>
          </article>
        ))}
      </div>
    </section>
  );
}
