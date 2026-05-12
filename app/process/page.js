import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectsSlideshow from "@/components/ProjectsSlideshow";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main>
        <Process />
        <ProjectsSlideshow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
