import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../common/Container";
import hero from "../../assets/images/hero.jpg";

const Hero = () => {
  return (

    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        overflow-hidden
        bg-[#020617]
      "
    >

      {/* BACKGROUND IMAGE */}

      <img
        src={hero}
        alt="Hero Background"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          scale-105
        "
      />

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-[#020617]/85" />

      {/* ORANGE GLOW */}

      <div
        className="
          absolute
          top-0
          left-0
          w-full
          h-full
          bg-gradient-to-r
          from-orange-500/10
          via-transparent
          to-orange-400/10
        "
      />

      <Container className="relative z-10 pt-24 sm:pt-28 lg:pt-32">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* UPDATED WELCOME TEXT */}

            <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="mb-8"
            >
              <p 
              className="
              inline-flex
              items-center
              justify-center

              max-w-full
              text-center

            text-orange-400

              text-sm
              sm:text-lg
              md:text-2xl
              lg:text-3xl

              font-black

              uppercase

              tracking-[1px]
              sm:tracking-[2px]

              px-4
              sm:px-6

              py-2
              sm:py-3

              rounded-full

              border
            border-orange-500/20

            bg-orange-500/10

              shadow-[0_0_30px_rgba(249,115,22,0.2)]
              "
              >
                Welcome To Ramshiya
                </p>
              </motion.div>

            {/* MAIN HEADING */}

            <h1
              className="
                text-3xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl

                font-black

                leading-tight

                text-white
              "
            >
              Smart IT
              <br />

              <span className="text-white/90">
                Solutions For
              </span>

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
                Modern Businesses
              </span>

            </h1>

            {/* UPDATED SMALLER DESCRIPTION */}

            <p
              className="
                mt-8

                text-gray-300

                text-sm
                sm:text-base
                md:text-lg

                leading-8

                max-w-2xl
              "
            >
              Driving Digital Transformation with Smart IT Solutions
            </p>

            {/* BUTTONS */}

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-10 w-full">

              {/* CONTACT BUTTON */}

              <Link
                to="/contact"
                className="
                  bg-gradient-to-r
                  from-orange-500
                  to-orange-600

                  hover:scale-105
                  hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]

                  px-6
                  py-3
                  sm:px-8
                  sm:py-4

                  rounded-full

                  w-full
                  sm:w-auto
                  text-center

                  font-semibold

                  transition-all
                  duration-300

                  text-white
                "
              >
                Book Free Consultation
              </Link>

              {/* SERVICES BUTTON */}

              <Link
                to="/services"
                className="
                  border
                  border-orange-500/40

                  hover:bg-orange-500/10
                  hover:border-orange-500

                  px-6
                  py-3
                  sm:px-8
                  sm:py-4

                  rounded-full

                  w-full
                  sm:w-auto
                  text-center

                  font-semibold

                  transition-all
                  duration-300

                  text-white
                "
              >
                Explore Services
              </Link>

              {/* NEW INTERNSHIP BUTTON */}

              <Link
                to="/internship"
                className="
                  border
                  border-orange-500/40

                  bg-orange-500/10

                  hover:bg-orange-500
                  hover:scale-105

                  px-6
                  py-3
                  sm:px-8
                  sm:py-4

                  rounded-full

                  w-full
                  sm:w-auto
                  text-center

                  font-semibold

                  transition-all
                  duration-300

                  text-white
                "
              >
                Apply Internship
              </Link>

            </div>

          </motion.div>

          {/* RIGHT CARDS */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:flex justify-center"
          >

            <div className="grid gap-6">

              {/* CARD 1 */}

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
                  bg-white/10

                  backdrop-blur-xl

                  border
                  border-orange-500/20

                  rounded-3xl

                  p-8

                  w-72

                  shadow-[0_0_40px_rgba(249,115,22,0.15)]
                "
              >

                <h2
                  className="
                    text-7xl
                    font-black
                    text-orange-400
                  "
                >
                  100%
                </h2>

                <p className="text-2xl mt-2 text-white">
                  Client Satisfaction
                </p>

              </motion.div>

              {/* CARD 2 */}

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
                  bg-white/10

                  backdrop-blur-xl

                  border
                  border-orange-500/20

                  rounded-3xl

                  p-8

                  w-72

                  shadow-[0_0_40px_rgba(249,115,22,0.15)]
                "
              >

                <h2
                  className="
                    text-7xl
                    font-black
                    text-orange-400
                  "
                >
                  AI
                </h2>

                <p className="text-2xl mt-2 text-white">
                  Powered Solutions
                </p>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </Container>

    </section>
  );
};

export default Hero;