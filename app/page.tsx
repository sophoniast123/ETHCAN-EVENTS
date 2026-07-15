import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import UpcomingEvents from "@/components/UpcomingEvents";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="home" className="overflow-x-clip">
        <Hero />
        <About />
        <Services />
        <UpcomingEvents />
        <Gallery />
        <Testimonials />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
