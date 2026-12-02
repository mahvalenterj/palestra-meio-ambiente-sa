import retrato from "../assets/marianna-valente.webp";
import { CONTATO } from "../config.js";
import { Eyebrow, Paragraph, Photo } from "./ui.jsx";

const mesas = [
  {
    title: "Na mesa do ESG",
    text: "Começou a atuar com reciclagem em 2018, na CEASA-RJ, mapeando a cadeia de resíduos e mobilizando parceiros. Em 2019, fundou o Instituto Reciclantes, que preside. Desenvolve projetos de educação ambiental e inclusão produtiva, entre eles o Banco Verde, uma proposta de economia circular baseada em pontos por coleta seletiva.",
  },
  {
    title: "Na mesa da tecnologia",
    text: "Atua em TI desde 2021, com experiências em desenvolvimento na Accenture e no Itaú e em qualidade de dados e homologação de IA na Involves. Lá, desenvolveu automações que reduziram trabalho manual. Em 2026, conquistou o segundo lugar no hackathon AWS Women in Cloud com a equipe CloudSister.",
  },
];

export default function Author() {
  return (
    <section
      id="autora"
      aria-labelledby="autora-titulo"
      className="mt-[clamp(48px,8vw,90px)] rounded-2xl bg-painel p-[clamp(20px,4vw,44px)]"
    >
      <div className="grid grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] items-center gap-[clamp(21px,4vw,44px)] max-[700px]:grid-cols-1">
        <Photo
          src={retrato}
          alt="Retrato de Marianna Valente com o Rio de Janeiro ao fundo"
          loading="lazy"
          width={960}
          height={1050}
          className="h-auto max-[700px]:max-w-[420px]"
        />
        <div>
          <Eyebrow>Sobre a autora</Eyebrow>
          <h2
            id="autora-titulo"
            className="my-[.3em] font-serif text-[clamp(2.15rem,5vw,3.6rem)] leading-[1.08] font-bold"
          >
            Conhece as duas mesas
          </h2>
          <Paragraph>
            Marianna Valente é cientista social pela UERJ, pós-graduada em
            Ciência de Dados pelo IBMR e formada em Análise e Desenvolvimento de
            Sistemas pela Uniasselvi.
          </Paragraph>
          <Paragraph>
            Na palestra <em>Meio Ambiente S.A.</em>, ela conecta o que aprendeu
            na cadeia da reciclagem ao que faz com dados, automação e IA. Essa
            experiência orienta a conversa sobre como medir resultados
            ambientais e ampliar a inclusão produtiva.
          </Paragraph>
          <a href={CONTATO.linkedin}>
            Ver perfil no LinkedIn
          </a>
        </div>
      </div>

      <div className="mt-[30px] grid grid-cols-2 gap-6 max-[700px]:grid-cols-1">
        {mesas.map(({ title, text }) => (
          <article key={title} className="border-t-2 border-borda">
            <h3 className="mt-3.5 mb-1.5 font-serif text-[1.35rem] font-bold">
              {title}
            </h3>
            <Paragraph>{text}</Paragraph>
          </article>
        ))}
      </div>
    </section>
  );
}
