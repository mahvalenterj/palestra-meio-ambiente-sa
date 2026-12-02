import cartaz from "../assets/cartaz-palestra.webp";
import { LINKS, MENSAGENS } from "../config.js";
import { Button, Eyebrow, Paragraph, Photo, WhatsIcon } from "./ui.jsx";

export default function Hero() {
  return (
    <div
      id="topo"
      className="grid grid-cols-2 items-center gap-[clamp(24px,5vw,60px)] max-[700px]:grid-cols-1"
    >
      <section>
        <Eyebrow>Palestra · Marianna Valente</Eyebrow>
        <h1 className="my-[.3em] font-serif text-[clamp(3rem,7vw,5rem)] leading-[1.08] font-bold">
          Meio Ambiente S.A.
        </h1>
        <Paragraph className="text-lg">
          Como usar dados e tecnologia para gerir resíduos, fortalecer a cadeia
          da reciclagem e acompanhar resultados de sustentabilidade.
        </Paragraph>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={LINKS.pagamento}>Garantir a palestra no meu evento</Button>
          <Button href={LINKS.whatsapp(MENSAGENS.contratar)} variant="whats">
            <WhatsIcon /> Falar no WhatsApp
          </Button>
        </div>
        <p className="mt-4 text-sm opacity-75">
          Resposta direta da palestrante, sem intermediários.
        </p>
      </section>
      <Photo
        src={cartaz}
        alt="Cartaz da palestra Meio Ambiente S.A., com Marianna Valente"
      />
    </div>
  );
}
