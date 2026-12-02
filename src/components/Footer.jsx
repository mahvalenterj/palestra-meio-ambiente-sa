import { CONTATO } from "../config.js";

export default function Footer() {
  return (
    <footer
      aria-label="Contato"
      className="mt-[clamp(48px,8vw,90px)] bg-texto px-[max(24px,5vw)] py-[26px] text-white"
    >
      <div className="mx-auto max-w-[980px]">
        <strong>Marianna Valente</strong>
        <div>Contato para palestras</div>
        <a className="text-rodape-link" href={`mailto:${CONTATO.email}`}>
          {CONTATO.email}
        </a>{" "}
        <span aria-hidden="true"> · </span>{" "}
        <a className="text-rodape-link" href={CONTATO.whatsappUrl}>
          WhatsApp {CONTATO.whatsappLabel}
        </a>
      </div>
    </footer>
  );
}
