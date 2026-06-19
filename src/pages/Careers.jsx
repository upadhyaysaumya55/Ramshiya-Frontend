import { useEffect } from "react";

import { motion } from "framer-motion";

import { Briefcase } from "lucide-react";

import { Send } from "lucide-react";

import { ArrowRight } from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";

import Footer from "../components/layout/Footer";

function Career() {
  useEffect(() => {
      document.title = "Careers | Ramshiya";
    }, []);

  const navigate = useNavigate();

  // ====================================
  // JOBS ARRAY
  // ====================================

  const jobs = [];

  return (
    <>
    <Navbar />

    <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* ==================================== */}
      {/* BACKGROUND GLOW */}
      {/* ==================================== */}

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

      {/* ==================================== */}
      {/* MAIN CONTAINER */}
      {/* ==================================== */}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">

        {/* ==================================== */}
        {/* HERO SECTION */}
        {/* ==================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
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
            Careers At Ramshiya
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
            Build Your Future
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
              With Ramshiya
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
            Join our innovative team and work on
            modern technologies, real-world
            projects, AI-driven solutions, cloud
            infrastructure, and enterprise-grade
            digital experiences.
          </p>

        </motion.div>

        {/* ==================================== */}
        {/* JOBS SECTION */}
        {/* ==================================== */}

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

          {/* CARD GLOW */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-orange-500/10
              to-transparent
            "
          ></div>

          <div className="relative z-10">

            {/* ==================================== */}
            {/* HEADING */}
            {/* ==================================== */}

            <div className="flex items-center gap-4 mb-12">

              <div
                className="
                  w-16
                  h-16

                  rounded-2xl

                  bg-orange-500/20

                  flex
                  items-center
                  justify-center
                "
              >
                <Briefcase
                  size={30}
                  className="text-orange-400"
                />
              </div>

              <div>

                <h2
                  className="
                    text-3xl
                    md:text-4xl
                    font-bold
                  "
                >
                  Current Openings
                </h2>

                <p className="text-slate-400 mt-2">
                  Explore opportunities to grow
                  with us.
                </p>

              </div>

            </div>

            {/* ==================================== */}
            {/* EMPTY STATE */}
            {/* ==================================== */}

            {jobs.length === 0 && (

              <div
                className="
                  text-center

                  py-20
                  px-6

                  border
                  border-dashed
                  border-orange-500/20

                  rounded-3xl

                  bg-white/[0.03]
                "
              >

                <div
                  className="
                    w-24
                    h-24

                    mx-auto
                    mb-8

                    rounded-full

                    bg-orange-500/10

                    flex
                    items-center
                    justify-center
                  "
                >
                  <Briefcase
                    size={40}
                    className="text-orange-400"
                  />
                </div>

                <h3
                  className="
                    text-3xl
                    font-bold
                    mb-6
                  "
                >
                  No Open Positions Right Now
                </h3>

                <p
                  className="
                    text-slate-300
                    text-lg
                    leading-9
                    max-w-2xl
                    mx-auto
                    mb-12
                  "
                >
                  We currently don’t have any job
                  openings available. However,
                  we’re always looking for
                  passionate and talented people.
                  Feel free to share your resume
                  with us for future opportunities.
                </p>

                {/* BUTTONS */}

                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    items-center
                    justify-center
                    gap-6
                  "
                >

                  {/* APPLY BUTTON */}

                  <motion.button
                    whileHover={{
                      scale: 1.03,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() =>
                      navigate("/internship")
                    }
                    className="
                      flex
                      items-center
                      gap-3

                      px-10
                      py-5

                      rounded-2xl

                      bg-gradient-to-r
                      from-orange-500
                      to-orange-600

                      hover:from-orange-400
                      hover:to-orange-500

                      text-lg
                      font-semibold

                      transition-all
                      duration-300

                      shadow-[0_0_35px_rgba(249,115,22,0.25)]
                    "
                  >

                    <Send size={22} />

                    Send Resume

                  </motion.button>

                  {/* CONTACT BUTTON */}

                  <motion.button
                    whileHover={{
                      scale: 1.03,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    onClick={() =>
                      navigate("/contact")
                    }
                    className="
                      flex
                      items-center
                      gap-3

                      px-10
                      py-5

                      rounded-2xl

                      border
                      border-orange-500/20

                      bg-white/5

                      hover:bg-orange-500/10

                      text-lg
                      font-semibold

                      transition-all
                      duration-300
                    "
                  >

                    Contact Us

                    <ArrowRight size={22} />

                  </motion.button>

                </div>

              </div>

            )}

            {/* ==================================== */}
            {/* FUTURE JOB CARDS */}
            {/* ==================================== */}

            {jobs.length > 0 && (

              <div className="grid gap-8">

                {jobs.map((job, index) => (

                  <div
                    key={index}
                    className="
                      p-8

                      rounded-3xl

                      border
                      border-orange-500/10

                      bg-white/[0.03]

                      hover:bg-white/[0.05]

                      transition-all
                    "
                  >

                    <h3
                      className="
                        text-2xl
                        font-bold
                        mb-4
                      "
                    >
                      {job.title}
                    </h3>

                    <p className="text-slate-300 leading-8">
                      {job.description}
                    </p>

                  </div>

                ))}

              </div>

            )}

          </div>

        </motion.div>

      </div>

    </section>
    <Footer />
  </>
  );
}

export default Career;