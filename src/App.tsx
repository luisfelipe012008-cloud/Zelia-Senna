import { Aprovados } from "./components/Aprovados";
import { Faq } from "./components/Faq";
import { CtaFinal, FloatingWhatsApp, Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Modalidades } from "./components/Modalidades";
import { Navbar } from "./components/Navbar";
import { Pacotes } from "./components/Pacotes";
import { Sobre } from "./components/Sobre";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Modalidades />
        <Pacotes />
        <Sobre />
        <Aprovados />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
