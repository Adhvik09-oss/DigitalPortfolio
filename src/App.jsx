import { useCallback, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import PCIS from "./components/PCIS";
import Quote from "./components/Quote";
import CareerForecast from "./components/CareerForecast";
import Mission from "./components/Mission";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import BootIntro from "./components/BootIntro";
import CustomCursor from "./components/CustomCursor";
import ParticleField from "./components/ParticleField";
import useActiveSection from "./hooks/useActiveSection";

export default function App() {
  const [booted, setBooted] = useState(false);
  const activeSection = useActiveSection();
  const finishBoot = useCallback(() => setBooted(true), []);

  return (
    <div className="text-text min-h-screen">
      {!booted && <BootIntro onFinish={finishBoot} />}
      <CustomCursor />
      <ParticleField activeSection={activeSection} />
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <PCIS />
          <Quote />
          <CareerForecast />
          <Mission />
          <Resume />
          <Contact />
        </main>
      </div>
    </div>
  );
}
