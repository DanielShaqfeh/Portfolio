import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { ReadyProvider } from "@/components/ReadyContext";

export default function Home() {
  return (
    <ReadyProvider>
      <main>
        <LoadingScreen />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
      </main>
      <Footer />
    </ReadyProvider>
  );
}
