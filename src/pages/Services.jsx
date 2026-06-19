import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ServicesPreview from "../components/home/ServicesPreview";
import CTA from "../components/home/CTA";

function Services() {
  useEffect(() => {
    document.title = "Services | Ramshiya";
  }, []);
  return (
    <>
      <Navbar />

      <main className="bg-[#020617] overflow-hidden">
        <ServicesPreview />
        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default Services;