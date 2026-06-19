import { useEffect } from "react";
import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import AboutPreview from "../components/home/AboutPreview"
import CTA from "../components/home/CTA"

function About() {
  useEffect(() => {
    document.title = "About | Ramshiya";
  }, []);

  return (
    <>
      <Navbar />

      <AboutPreview />

      <CTA />

      <Footer />
    </>
  )
}

export default About