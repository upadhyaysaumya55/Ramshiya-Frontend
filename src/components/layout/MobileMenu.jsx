import { Link } from "react-router-dom"

function MobileMenu({ open }) {

  if (!open) return null

  return (
    <div className="fixed top-0 left-0 w-full h-screen bg-slate-950 z-50 flex flex-col items-center justify-center gap-8 text-2xl font-semibold">

      <Link to="/">Home</Link>

      <Link to="/about">About</Link>

      <Link to="/services">Services</Link>

      <Link to="/industries">Industries</Link>

      <Link to="/why-choose-us">Why Choose Us</Link>

      <Link to="/careers">Careers</Link>

      <Link to="/contact">Contact</Link>

    </div>
  )
}

export default MobileMenu