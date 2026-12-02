import { LINKS, MENSAGENS } from "../config.js";
import { Button, H2, Paragraph, WhatsIcon } from "./ui.jsx";

export default function FinalCta() {
  return (
    <section className="mt-[clamp(48px,8vw,90px)] rounded-2xl bg-link p-[clamp(28px,5vw,60px)] text-center text-white">
      <H2 className="mx-auto max-w-[22ch]">Leve Meio Ambiente S.A. para o seu palco</H2>
      <Paragraph className="mx-auto">
        Garanta agora ou tire suas dúvidas direto com a palestrante.
      </Paragraph>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href={LINKS.pagamento} variant="light">Garantir a palestra</Button>
        <Button href={LINKS.whatsapp(MENSAGENS.duvida)} variant="whats">
          <WhatsIcon /> Tirar dúvidas no WhatsApp
        </Button>
      </div>
    </section>
  );
}
