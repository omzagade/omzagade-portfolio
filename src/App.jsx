import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScrollProvider } from "./lib/SmoothScroll.jsx";
import Grain from "./components/ui/Grain.jsx";
import CursorLight from "./components/ui/CursorLight.jsx";
import Loader from "./components/ui/Loader.jsx";
import Header from "./components/ui/Header.jsx";
import SideRail from "./components/ui/SideRail.jsx";
import ParticleField from "./components/canvas/ParticleField.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Expertise from "./sections/Expertise.jsx";
import Projects from "./sections/Projects.jsx";
import Research from "./sections/Research.jsx";
import Journey from "./sections/Journey.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const onDone = useCallback(() => setLoaded(true), []);

  // web fonts change text metrics, so recalculate scroll positions once they land
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <SmoothScrollProvider locked={!loaded}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <ParticleField />
      <CursorLight />
      <Grain />

      <AnimatePresence>{!loaded && <Loader key="loader" onDone={onDone} />}</AnimatePresence>

      <Header ready={loaded} />
      <SideRail ready={loaded} />

      <main id="main" className="relative z-[2]">
        <Hero ready={loaded} />
        <About />
        <Expertise />
        <Projects />
        <Research />
        <Journey />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
}
