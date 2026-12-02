import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Topics from "./components/Topics.jsx";
import ForWhom from "./components/ForWhom.jsx";
import Ebook from "./components/Ebook.jsx";
import Author from "./components/Author.jsx";
import Group from "./components/Group.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1120px] p-[clamp(24px,5vw,70px)]">
        <Hero />
        <Topics />
        <ForWhom />
        <Ebook />
        <Author />
        <Group />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
