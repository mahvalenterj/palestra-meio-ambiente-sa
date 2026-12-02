import { LINKS } from "../config.js";
import { Button } from "./ui.jsx";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-borda/15 bg-fundo/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-[clamp(24px,5vw,70px)] py-3">
        <a href="#topo" className="font-serif text-lg text-texto no-underline">
          Meio Ambiente S.A.
        </a>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a href="#pilares" className="font-semibold text-texto no-underline">Temas</a>
          <a href="#ebook" className="font-semibold text-texto no-underline">E-book grátis</a>
          <a href="#autora" className="font-semibold text-texto no-underline">Autora</a>
        </nav>
        <Button href={LINKS.pagamento} className="!px-5 !py-2 text-sm">
          Garantir palestra
        </Button>
      </div>
    </header>
  );
}
