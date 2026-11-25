import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Studio from "@/components/sections/Studio";
import WhatWeDo from "@/components/sections/WhatWeDo";
import ServicePanels from "@/components/sections/ServicePanels";
import ProcessStrip from "@/components/sections/ProcessStrip";
import Process from "@/components/sections/Process";
import SelectedWork from "@/components/sections/SelectedWork";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <Studio />
        <WhatWeDo />
        <ServicePanels />
        <ProcessStrip />
        <Process />
        <SelectedWork />
      </main>
      <Footer />
    </>
  );
}
