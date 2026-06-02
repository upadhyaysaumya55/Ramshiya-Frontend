import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function CTA() {
  return (

    <section className="py-28 bg-[#020617] overflow-hidden relative">

      {/* ORANGE GLOW */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[700px]
          h-[700px]
          bg-orange-500/10
          blur-[140px]
          rounded-full
          pointer-events-none
        "
      ></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-orange-500/20
            bg-gradient-to-br
            from-slate-900
            via-[#111827]
            to-slate-950
            p-8
            sm:p-12
            md:p-16
            text-center
            shadow-[0_0_60px_rgba(249,115,22,0.12)]
          "
        >

          {/* BACKGROUND GLOW */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-orange-500/10
              via-transparent
              to-orange-600/10
            "
          ></div>

          {/* CONTENT */}

          <div className="relative z-10">

            {/* SMALL TEXT */}

            <p
              className="
                text-orange-400
                uppercase
                tracking-[8px]
                mb-6
                text-sm
                sm:text-base
                font-semibold
              "
            >
              Let’s Work Together
            </p>

            {/* HEADING */}

            <h2
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                font-black
                text-white
                leading-tight
                mb-8
              "
            >
              Ready To Transform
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
                Your IT Experience?
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                text-slate-300
                text-lg
                md:text-xl
                leading-9
                max-w-3xl
                mx-auto
                mb-12
              "
            >
              Get in touch with us today to discuss customized
              IT solutions, AI-driven support systems, and
              scalable infrastructure services tailored for
              your business growth.
            </p>

            {/* BUTTON */}

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >

              <Link
                to="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  bg-gradient-to-r
                  from-orange-500
                  to-orange-600
                  hover:from-orange-400
                  hover:to-orange-500
                  text-white
                  px-10
                  py-5
                  rounded-full
                  font-semibold
                  text-lg
                  transition-all
                  duration-300
                  shadow-[0_0_40px_rgba(249,115,22,0.3)]
                "
              >
                Get Free Consultation →
              </Link>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default CTA;