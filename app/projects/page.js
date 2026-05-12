import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectShowcase from "@/components/ProjectShowcase";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main>
        <ProjectShowcase />
        <div className="h-0.5 w-full bg-wood-400" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
