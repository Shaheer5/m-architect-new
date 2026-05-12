import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectsSlideshow from "@/components/ProjectsSlideshow";
import About from "@/components/Overview";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollReveal />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProjectsSlideshow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
