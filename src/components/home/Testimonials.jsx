import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "../../data/testimonialsData";

function Testimonials() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const slider = setInterval(() => {

      setCurrent((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );

    }, 5000);

    return () => clearInterval(slider);

  }, []);

  const nextSlide = () => {

    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );

  };

  const prevSlide = () => {

    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );

  };

  return (

    <section className="py-28 bg-[#020617] overflow-hidden relative">

      {/* ORANGE GLOW */}

      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[700px]
          bg-orange-500/10
          blur-[140px]
          rounded-full
          pointer-events-none
        "
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="relative">

          {/* LEFT ARROW */}

          <button
            onClick={prevSlide}
            className="
              absolute
              left-0
              top-1/2
              -translate-y-1/2
              z-20
              hidden
              md:flex
              items-center
              justify-center
              text-orange-400
              hover:text-orange-300
              hover:scale-110
              transition-all
              duration-300
            "
          >
            <span className="text-7xl font-thin">←</span>
          </button>

          {/* RIGHT ARROW */}

          <button
            onClick={nextSlide}
            className="
              absolute
              right-0
              top-1/2
              -translate-y-1/2
              z-20
              hidden
              md:flex
              items-center
              justify-center
              text-orange-400
              hover:text-orange-300
              hover:scale-110
              transition-all
              duration-300
            "
          >
            <span className="text-7xl font-thin">→</span>
          </button>

          {/* CONTENT */}

          <div className="max-w-5xl mx-auto text-center">

            {/* SMALL HEADING */}

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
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
              Testimonials
            </motion.p>

            {/* MAIN HEADING */}

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                font-black
                text-white
                mb-16
                leading-tight
              "
            >
              What Our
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
                Clients Say
              </span>
            </motion.h2>

            {/* TESTIMONIAL CARD */}

            <div
              className="
                relative
                bg-slate-900/70
                border
                border-orange-500/20
                rounded-[40px]
                p-8
                md:p-14
                backdrop-blur-xl
                overflow-hidden
                shadow-[0_0_50px_rgba(249,115,22,0.08)]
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
                  opacity-50
                "
              ></div>

              <AnimatePresence mode="wait">

                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10"
                >

                  {/* QUOTE ICON */}

                  <div
                    className="
                      text-7xl
                      text-orange-500
                      mb-6
                      leading-none
                    "
                  >
                    “
                  </div>

                  {/* TESTIMONIAL TEXT */}

                  <p
                    className="
                      text-slate-300
                      text-lg
                      sm:text-xl
                      md:text-3xl
                      leading-relaxed
                      font-medium
                      mb-14
                    "
                  >
                    {testimonials[current].quote}
                  </p>

                  {/* ROLE */}

                  <h3
                    className="
                      text-orange-400
                      text-xl
                      md:text-2xl
                      font-semibold
                      mb-12
                    "
                  >
                    {testimonials[current].role}
                  </h3>

                </motion.div>

              </AnimatePresence>

              {/* DOTS */}

              <div className="flex justify-center gap-4 relative z-10">

                {testimonials.map((_, index) => (

                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`
                      w-4
                      h-4
                      rounded-full
                      transition-all
                      duration-300

                      ${
                        current === index
                          ? "bg-orange-500 scale-125 shadow-[0_0_20px_rgba(249,115,22,0.7)]"
                          : "border-2 border-orange-400/60"
                      }
                    `}
                  ></button>

                ))}

              </div>

            </div>

            {/* MOBILE BUTTONS */}

            <div className="flex md:hidden justify-center gap-8 mt-10">

              <button
                onClick={prevSlide}
                className="
                  text-orange-400
                  hover:text-orange-300
                  text-5xl
                  transition-all
                "
              >
                ←
              </button>

              <button
                onClick={nextSlide}
                className="
                  text-orange-400
                  hover:text-orange-300
                  text-5xl
                  transition-all
                "
              >
                →
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Testimonials;