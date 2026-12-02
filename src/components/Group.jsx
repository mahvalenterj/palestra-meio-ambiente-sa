import { LINKS } from "../config.js";
import { Button, Eyebrow, H2, Paragraph, WhatsIcon } from "./ui.jsx";

export default function Group() {
  return (
    <section className="mt-[clamp(48px,8vw,90px)] text-center">
      <Eyebrow className="mx-auto">Comunidade</Eyebrow>
      <H2>Entre no grupo e acompanhe as novidades</H2>
      <Paragraph className="mx-auto">
        Datas de palestras, materiais e conversa sobre dados, reciclagem e ESG,
        direto no seu WhatsApp.
      </Paragraph>
      <Button href={LINKS.grupo} variant="whats" className="mt-2">
        <WhatsIcon /> Entrar no grupo do WhatsApp
      </Button>
    </section>
  );
}
