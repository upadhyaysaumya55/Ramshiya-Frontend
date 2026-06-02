import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Industries from "../pages/Industries";
import WhyChooseUs from "../pages/WhyChooseUs";
import Contact from "../pages/Contact";
import Careers from "../pages/Careers";
import ServicePreview from "../pages/ServicePreview";
import Internship from "../pages/Internship";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";
import ProtectedRoute from "../components/protected/ProtectedRoute";

import ScrollToTop from "../components/common/ScrollToTop";
import PrivacyPolicy from "../pages/PrivacyPolicy";

function AppRoutes() {
  return (
    <BrowserRouter>

      {/* Scroll To Top */}
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/why-choose-us" element={<WhyChooseUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/services/:slug" element={<ServicePreview />} />
        <Route path="/internship" element={<Internship />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute> } />
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;