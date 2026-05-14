import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import About from "@/components/Overview";
import OurTeam from "@/components/OurTeam";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main>
        <About />
        <OurTeam />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
