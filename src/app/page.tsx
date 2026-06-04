import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Interests } from "@/components/Interests";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden />
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Interests />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
