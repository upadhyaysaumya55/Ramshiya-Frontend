import { useEffect } from "react";
import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import WhyChoosePreview from "../components/home/WhyChoosePreview"

function WhyChooseUs() {
  useEffect(() => {
    document.title = "WhyChooseUs | Ramshiya";
  }, []);
  return (
    <>
      <Navbar />

      <WhyChoosePreview />

      <Footer />
    </>
  )
}

export default WhyChooseUs