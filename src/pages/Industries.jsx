import { useEffect } from "react";
import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import IndustriesPreview from "../components/home/IndustriesPreview"

function Industries() {
  useEffect(() => {
      document.title = "Industries | Ramshiya";
    }, []);
  return (
    <>
      <Navbar />

      <IndustriesPreview />

      <Footer />
    </>
  )
}

export default Industries