import { useEffect } from "react";

import { useState } from "react";

import { motion } from "framer-motion";

import { X } from "lucide-react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

function Internship() {
  useEffect(() => {
      document.title = "Internship | Ramshiya";
    }, []);

  const navigate = useNavigate();

  // ====================================
  // FORM STATE
  // ====================================

  const [formData, setFormData] = useState({

    firstName: "",

    lastName: "",

    email: "",

    phone: "",

    course: "",

    college: "",

    skills: "",

    message: "",

  });

  const [resume, setResume] = useState(null);

  const [consent, setConsent] = useState(false);

  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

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
  // HANDLE FILE CHANGE
  // ====================================

  const handleFileChange = (e) => {

    setResume(e.target.files[0]);

  };

  // ====================================
  // HANDLE SUBMIT
  // ====================================

  // ====================================
// HANDLE SUBMIT
// ====================================

const handleSubmit = async (e) => {

  e.preventDefault();

  if (!consent) {
  setErrorMessage(
    "Please accept the Privacy Policy and Consent Agreement."
  );

  return;
}

  try {

    setLoading(true);

    setSuccessMessage("");

    setErrorMessage("");

    const data = new FormData();

    Object.keys(formData).forEach((key) => {

      data.append(key, formData[key]);

    });

    if (resume) {

      data.append("resume", resume);

    }

    const response = await axios.post(

      `${import.meta.env.VITE_API_URL}/api/internship`,

      data,

      {

        headers: {

          "Content-Type":
            "multipart/form-data",

        },

      }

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

      phone: "",

      course: "",

      college: "",

      skills: "",

      message: "",

    });

    // CLEAR RESUME STATE

    setResume(null);

    // CLEAR CONSENT STATE

    setConsent(false);

    // CLEAR FILE INPUT

    document.querySelector(
      'input[type="file"]'
    ).value = "";

    // AUTO HIDE SUCCESS MESSAGE

    setTimeout(() => {

      setSuccessMessage("");

    }, 4000);

  } catch (error) {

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


    <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* ORANGE GLOW */}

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
          z-50

          w-14
          h-14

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
        "
      >
        <X size={30} />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">

        {/* HEADING */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="text-center mb-20"
        >

          <p
            className="
              text-orange-400
              uppercase
              tracking-[10px]
              mb-6
              font-semibold
            "
          >
            Internship Program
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
            Apply For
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
              Industrial Internship
            </span>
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
            Join Ramshiya’s live internship
            program and gain real-world
            experience through industry
            projects, mentorship, and
            practical training.
          </p>

        </motion.div>

        {/* FORM */}

        <motion.div
          initial={{
            opacity: 0,
            y: 80,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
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

            {/* NAME */}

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
                  required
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
                  "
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
                  required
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
                  "
                />

              </div>

            </div>

            {/* EMAIL + PHONE */}

            <div className="grid md:grid-cols-2 gap-8">

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  Email *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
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
                  "
                />

              </div>

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  Phone *
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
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
                  "
                />

              </div>

            </div>

            {/* COURSE + COLLEGE */}

            <div className="grid md:grid-cols-2 gap-8">

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  Course *
                </label>

                <input
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="Enter course"
                  required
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
                  "
                />

              </div>

              <div>

                <label className="block mb-4 text-lg font-semibold">
                  College *
                </label>

                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Enter college name"
                  required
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
                  "
                />

              </div>

            </div>

            {/* SKILLS */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Skills *
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Node.js, Python..."
                required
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
                "
              />

            </div>

            {/* RESUME */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Upload Resume *
              </label>

              <input
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                required
                className="
                  w-full
                  p-5
                  rounded-2xl
                  bg-white/5
                  border
                  border-orange-500/10
                  file:bg-orange-500
                  file:border-none
                  file:text-white
                  file:px-5
                  file:py-2
                  file:rounded-xl
                "
              />

            </div>

            {/* MESSAGE */}

            <div>

              <label className="block mb-4 text-lg font-semibold">
                Message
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
                "
              ></textarea>

            </div>

            {/* SUCCESS */}

            {successMessage && (

              <p className="text-green-400 text-lg">

                {successMessage}

              </p>

            )}

            {/* ERROR */}

            {errorMessage && (

              <p className="text-red-400 text-lg">

                {errorMessage}

              </p>

            )}

            <div 
            className="
          bg-slate-800/50
            border
          border-orange-500/20
            rounded-2xl
            p-5
            flex
            items-start
            gap-4
            "
            >
              
              <input 
              type="checkbox"
              id="consent"
              checked={consent} 
              onChange={(e) => 
                setConsent(e.target.checked)
              } 
              className="
              mt-1
              w-5
              h-5
            accent-orange-500
              cursor-pointer
              "
              />
              
              <label 
              htmlFor="consent"
              className="
            text-slate-300
              leading-7
              cursor-pointer
              "
              >
                
                I agree to the collection, storage and
                processing of my personal information
                by Ramshiya Technologies Pvt. Ltd.
                for internship application review,
                recruitment communication and related
                opportunities. I have read and accept
                the Privacy Policy.
                
                
                <span 
                onClick={() => 
                  navigate("/privacy-policy")
                }
                className="
              text-orange-400
              hover:text-orange-300
                underline
                ml-1
                cursor-pointer
                "
                >
                  View Privacy Policy
                </span>
              </label>

            </div> 


            {/* BUTTON */}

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
              "
            >

              {loading
                ? "Submitting..."
                : "Apply Now"}

            </motion.button>

          </form>

        </motion.div>

      </div>

    </section>
  );
}

export default Internship;