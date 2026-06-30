import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import Services from "./components/Services";
import EstudioBiomecanico from "./components/EstudioBiomecanico";
import Plantillas from "./components/Plantillas";
import WhyChooseUs from "./components/WhyChooseUs";
import Opiniones from "./components/Opiniones";
import Proceso from "./components/Proceso";
import FAQ from "./components/FAQ";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <EstudioBiomecanico />
        <Plantillas />
        <WhyChooseUs />
        <Opiniones />
        <Proceso />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
