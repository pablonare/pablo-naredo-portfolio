import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Education, Experience, Projects, Recommendation, Skills } from "@/components/Sections";
import Contact, { Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Recommendation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
