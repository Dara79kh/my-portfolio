import { Backdrop } from "@/components/Backdrop";
import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { Stack } from "@/sections/Stack";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "./layout/Footer";
import { FAQ } from "./sections/FAQ";
import { useMotion } from "@/hooks/useMotion";

function App() {
  useMotion();

  return (
    <div className="min-h-screen">
      <Backdrop />
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <About />
        <Projects />
        <Experience />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
