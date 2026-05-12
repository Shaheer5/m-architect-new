import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Services2 from "@/components/Services2";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <main>
        {/* <Services /> */}
        <Services2 />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
