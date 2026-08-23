import Hero from "../components/Hero/Hero.jsx";
import Services from "../components/Services/Services.jsx";
import Pricing from "../components/Pricing/Pricing.jsx";
import BeforeAfter from "../components/BeforeAfter/BeforeAfter.jsx";
import About from "../components/About/About.jsx";
import ServiceArea from "../components/ServiceArea/ServiceArea.jsx";
import CTA from "../components/CTA/CTA.jsx";

function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Pricing />
      <BeforeAfter />
      <About />
      <ServiceArea />
      <CTA />
    </main>
  );
}

export default Home;
