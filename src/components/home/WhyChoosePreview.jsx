import { motion } from "framer-motion";
import { whyChooseData } from "../../data/whyChooseData";

function WhyChoosePreview() {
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
          w-[900px]
          h-[900px]
          bg-orange-500/10
          blur-[160px]
          rounded-full
          pointer-events-none
        "
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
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
            Why Choose Us
          </p>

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
            Why Choose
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
              Ramshiya Services?
            </span>
          </h2>

          <p
            className="
              text-slate-300
              text-lg
              leading-10
              max-w-4xl
              mx-auto
            "
          >
            We provide innovative IT consultancy, AI-powered
            solutions, infrastructure services, and expert
            technical support designed to help businesses
            grow efficiently in the modern digital world.
          </p>

        </motion.div>

        {/* CARDS */}

        <div className="space-y-10">

          {whyChooseData.map((item, index) => (

            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="
                relative
                group
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-[32px]
                p-8
                md:p-12
                backdrop-blur-xl
                overflow-hidden
                transition-all
                duration-500
                hover:border-orange-500/40
                hover:shadow-[0_0_50px_rgba(249,115,22,0.15)]
              "
            >

              {/* CARD GLOW */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-r
                  from-orange-500/10
                  to-transparent
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              ></div>

              <div
                className="
                  relative
                  z-10
                  grid
                  lg:grid-cols-[120px_1fr]
                  gap-8
                  items-start
                "
              >

                {/* NUMBER */}

                <div
                  className="
                    w-24
                    h-24
                    rounded-3xl
                    bg-orange-500/10
                    border
                    border-orange-500/20
                    flex
                    items-center
                    justify-center
                    text-4xl
                    md:text-5xl
                    font-black
                    text-orange-400
                    shadow-[0_0_30px_rgba(249,115,22,0.15)]
                  "
                >
                  {item.number}
                </div>

                {/* CONTENT */}

                <div>

                  <h3
                    className="
                      text-2xl
                      sm:text-3xl
                      md:text-4xl
                      font-black
                      text-white
                      leading-tight
                      mb-6
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      text-slate-400
                      leading-9
                      text-lg
                    "
                  >
                    {item.description}
                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChoosePreview;