import { LINKS, MENSAGENS } from "../config.js";
import { WhatsIcon } from "./ui.jsx";

export default function WhatsAppFloat() {
  return (
    <a
      href={LINKS.whatsapp(MENSAGENS.contratar)}
      aria-label="Falar no WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] !text-white shadow-lg transition hover:scale-105"
    >
      <WhatsIcon className="h-7 w-7" />
    </a>
  );
}
