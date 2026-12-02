import { LINKS } from "../config.js";
import { Button, Eyebrow, H2 } from "./ui.jsx";

const publicos = [
  "Empresas e áreas de ESG e sustentabilidade",
  "Times de RH e liderança que querem engajar pessoas",
  "Cooperativas, ONGs e cadeia da reciclagem",
  "Universidades, congressos e eventos de tecnologia",
];

export default function ForWhom() {
  return (
    <section className="mt-[clamp(48px,8vw,90px)] rounded-2xl bg-texto p-[clamp(24px,4vw,48px)] text-white">
      <Eyebrow className="!text-rodape-link">Para quem é</Eyebrow>
      <H2>Uma palestra para quem precisa mostrar números, não só boas intenções</H2>
      <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 max-[700px]:grid-cols-1">
        {publicos.map((p) => (
          <li key={p} className="flex gap-3">
            <span aria-hidden="true" className="mt-0.5 text-rodape-link">✓</span>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button href={LINKS.pagamento} variant="light">
          Quero essa palestra no meu evento
        </Button>
      </div>
    </section>
  );
}
