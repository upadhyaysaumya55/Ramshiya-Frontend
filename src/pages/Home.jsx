import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import ServicesPreview from "../components/home/ServicesPreview";
import Testimonials from "../components/home/Testimonials";

function Home() {
   useEffect(() => {
    document.title = "Home | Ramshiya";
  }, []);

  return (
    <>
      <Navbar />

      <Hero />

      <AboutPreview />

      <ServicesPreview />

      <Testimonials />

      <Footer />
    </>
  );
}

export default Home;