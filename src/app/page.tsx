import AmbientFx from "@/components/AmbientFx";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Trajectory from "@/components/Trajectory";
import Projects from "@/components/Projects";
import LabNotes from "@/components/LabNotes";
import Philosophy from "@/components/Philosophy";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AmbientFx />
      <Nav />

      {/* Skip link for keyboard users */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium focus:text-black"
        style={{ background: "rgb(245 165 36)" }}
      >
        Skip to content
      </a>

      <main
        className="relative z-10 px-5 md:px-12 lg:px-24 max-w-[1400px] mx-auto"
        id="main-content"
      >
        <Hero />
        <About />
        <Trajectory />
        <Projects />
        <LabNotes />
        <Philosophy />
        <Connect />
        <Footer />
      </main>
    </>
  );
}
