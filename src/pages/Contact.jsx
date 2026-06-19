import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Contact() {
  useEffect(() => {
      document.title = "Contact | Ramshiya";
    }, []);

  const navigate = useNavigate();

  // ====================================
  // FORM STATE
  // ====================================

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const [consent, setConsent] = useState(false);

  // ====================================
  // HANDLE INPUT CHANGE
  // ====================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ====================================
  // HANDLE FORM SUBMIT
  // ====================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setSuccessMessage("");

      setErrorMessage("");

      const response = await axios.post(

        `${import.meta.env.VITE_API_URL}/api/contact`,

        formData

      );

      // SUCCESS MESSAGE

      setSuccessMessage(
        response.data.message
      );

      // CLEAR FORM

      setFormData({

        firstName: "",

        lastName: "",

        email: "",

        company: "",

        phone: "",

        message: "",

      });

      // AUTO HIDE SUCCESS MESSAGE

      setTimeout(() => {

        setSuccessMessage("");

      }, 4000);

    } catch (error) {

      // ERROR MESSAGE

      setErrorMessage(

        error.response?.data?.message ||

        "Something went wrong"

      );

      // AUTO HIDE ERROR MESSAGE

      setTimeout(() => {

        setErrorMessage("");

      }, 4000);

    } finally {

      setLoading(false);

    }

  };

  return (
    <>
    <Navbar />

    <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* ORANGE GLOW EFFECTS */}

      <div
        className="
          absolute
          top-0
          left-0
          w-[500px]
          h-[500px]
          bg-orange-500/20
          blur-[140px]
          rounded-full
        "
      ></div>

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[500px]
          h-[500px]
          bg-orange-400/20
          blur-[140px]
          rounded-full
        "
      ></div>

      {/* CLOSE BUTTON */}

      <button
        onClick={() => navigate(-1)}
        className="
          fixed
          top-6
          right-6
          md:top-8
          md:right-8
          z-50

          w-14
          h-14
          md:w-16
          md:h-16

          rounded-full
          border
          border-orange-500/20

          bg-white/10
          backdrop-blur-xl

          flex
          items-center
          justify-center

          hover:bg-orange-500
          hover:rotate-90

          transition-all
          duration-300

          shadow-[0_0_30px_rgba(249,115,22,0.2)]
        "
      >
        <X size={34} />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >

          <p
            className="
              text-orange-400
              uppercase
              tracking-[10px]
              mb-6
              text-sm
              sm:text-base
              font-semibold
            "
          >
            Contact Us
          </p>

          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-7xl
              font-black
              leading-tight
              mb-8
            "
          >
            Let’s Build
            <span
              className="
                block
                bg-gradient-to-r
                from-orange-400
                to-orange-600
                bg-clip-text
                text-transparent
              "
            >
              Something Amazing
            </span>

            Together
          </h1>

          <p
            className="
              text-slate-300
              text-lg
              md:text-xl
              leading-10
              max-w-4xl
              mx-auto
            "
          >
            We provide innovative IT services, AI-powered
            support, infrastructure solutions, internship
            programs, and enterprise technologies tailored
            for modern businesses and future professionals.
          </p>

        </motion.div>

        {/* FORM CONTAINER */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            relative
            overflow-hidden

            bg-slate-900/70

            border
            border-orange-500/10

            backdrop-blur-2xl

            rounded-[40px]

            p-6
            sm:p-8
            md:p-14

            shadow-[0_0_60px_rgba(249,115,22,0.1)]
          "
        >

          {/* FORM GLOW */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-orange-500/10
              to-transparent
            "
          ></div>

          <form
            onSubmit={handleSubmit}
            className="relative z-10 space-y-10"
          >

            {/* FIRST + LAST NAME */}

            <div className="grid md:grid-cols-2 gap-8">

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  First Name *
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className="
                    w-full
                    h-16
                    px-6
                    rounded-2xl
                    bg-white/5
                    border
                    border-orange-500/10
                    outline-none
                    focus:border-orange-500
                    focus:bg-white/10
                    transition-all
                  "
                  required
                />

              </div>

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  Last Name *
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className="
                    w-full
                    h-16
                    px-6
                    rounded-2xl
                    bg-white/5
                    border
                    border-orange-500/10
                    outline-none
                    focus:border-orange-500
                    focus:bg-white/10
                    transition-all
                  "
                  required
                />

              </div>

            </div>

            {/* EMAIL */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Email *
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="
                  w-full
                  h-16
                  px-6
                  rounded-2xl
                  bg-white/5
                  border
                  border-orange-500/10
                  outline-none
                  focus:border-orange-500
                  focus:bg-white/10
                  transition-all
                "
                required
              />

            </div>

            {/* COMPANY */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Company Name
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter company name"
                className="
                  w-full
                  h-16
                  px-6
                  rounded-2xl
                  bg-white/5
                  border
                  border-orange-500/10
                  outline-none
                  focus:border-orange-500
                  focus:bg-white/10
                  transition-all
                "
              />

            </div>

            {/* PHONE */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="
                  w-full
                  h-16
                  px-6
                  rounded-2xl
                  bg-white/5
                  border
                  border-orange-500/10
                  outline-none
                  focus:border-orange-500
                  focus:bg-white/10
                  transition-all
                "
              />

            </div>

            {/* MESSAGE */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Message *
              </label>

              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="
                  w-full
                  p-6
                  rounded-3xl
                  bg-white/5
                  border
                  border-orange-500/10
                  outline-none
                  resize-none
                  focus:border-orange-500
                  focus:bg-white/10
                  transition-all
                "
                required
              ></textarea>

            </div>

            {/* SUCCESS MESSAGE */}

            {successMessage && (

              <p className="text-green-400 text-lg font-medium">

                {successMessage}

              </p>

            )}

            {/* ERROR MESSAGE */}

            {errorMessage && (

              <p className="text-red-400 text-lg font-medium">

                {errorMessage}

              </p>

            )}

            {/* CONSENT CHECKBOX */}
            
            <div 
            className="
          bg-white/5
            border
          border-orange-500/10
            rounded-2xl
            p-5
            "
            >
              
              <label className="flex items-start gap-4 cursor-pointer">
                <input 
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="
                mt-1
                h-5
                w-5
              accent-orange-500
              "
              required
              />
              
              <span 
              className="
            text-slate-300
              text-sm
              leading-7
              "
              > 
              I consent to Ramshiya Technologies storing 
              and processing my submitted information for 
              responding to my inquiry for relevant services. 
              I have read and agree to the Privacy Policy.{" "}
              <span 
              onClick={() => navigate("/privacy-policy")}
              className="
            text-orange-400
              underline
              cursor-pointer
            hover:text-orange-300
              "
              >
                Privacy Policy
              </span>.
              </span>

              </label>
            </div>

            {/* SUBMIT BUTTON */}

            <motion.button 
            type="submit"
            disabled={!consent || loading}
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                w-full
                h-16

                rounded-2xl

                bg-gradient-to-r
                from-orange-500
                to-orange-600

                hover:from-orange-400
                hover:to-orange-500

                text-white
                text-xl
                font-bold

                transition-all
                duration-300

                disabled:opacity-50
                disabled:cursor-not-allowed

                shadow-[0_0_35px_rgba(249,115,22,0.25)]
              "
            >

              {loading ? "Submitting..." : "Submit"}

            </motion.button>

          </form>

        </motion.div>

      </div>

    </section>
    <Footer/>
    </>
  );
}

export default Contact;