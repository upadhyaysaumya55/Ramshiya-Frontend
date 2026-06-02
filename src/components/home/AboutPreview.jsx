import { motion } from "framer-motion";
import about from "../../assets/images/about.jpg";

function AboutPreview() {
  return (
    <section className="py-28 bg-[#020617] overflow-hidden">

      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          grid
          lg:grid-cols-2
          gap-16
          lg:gap-24
          items-center
        "
      >

        {/* IMAGE SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >

          {/* ORANGE GLOW */}

          <div
            className="
              absolute
              -inset-4
              bg-gradient-to-r
              from-orange-500/20
              to-orange-600/10
              blur-3xl
              rounded-[40px]
            "
          ></div>

          <img
            src={about}
            alt="About Ramshiya"
            className="
              relative
              rounded-[32px]
              shadow-[0_0_50px_rgba(249,115,22,0.15)]
              border
              border-orange-500/20
              object-cover
              w-full
              hover:scale-[1.02]
              transition-all
              duration-500
            "
          />

        </motion.div>

        {/* CONTENT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          {/* SMALL HEADING */}

          <p
            className="
              text-orange-400
              uppercase
              tracking-[6px]
              mb-6
              text-sm
              font-semibold
            "
          >
            About Us
          </p>

          {/* MAIN HEADING */}

          <h2
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl

              font-black

              leading-[1.2]

              text-white

              mb-12
            "
          >

            <span className="block">
              Welcome to
            </span>

            <span
              className="
                block

                pt-2

                bg-gradient-to-r
                from-orange-400
                to-orange-600

                bg-clip-text
                text-transparent
              "
            >
              Ramshiya
            </span>

          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              text-slate-300
              leading-9
              text-lg
              mb-10
            "
          >

            Ramshiya is a Startup IT consultancy agency offering
            specialized services to meet your business needs.

            <br />
            <br />

            We provide expert solutions tailored to your
            requirements, from IT support to infrastructure
            design and implementation.

            <br />
            <br />

            Our hands-on industrial internship program offers
            real-world experience and mentorship, bridging the
            gap between academic knowledge and industry demands.

            <br />
            <br />

            Additionally, our AI-driven IT helpdesk ensures
            faster issue resolution and operational efficiency.

          </p>

          {/* STATS */}

          <div
            className="
              grid
              sm:grid-cols-2
              gap-6
            "
          >

            <motion.div
              whileHover={{ y: -8 }}
              className="
                bg-slate-900/70
                border
                border-orange-500/20
                rounded-3xl
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
              "
            >

              <h3
                className="
                  text-4xl
                  font-black
                  text-orange-400
                  mb-3
                "
              >
                24/7
              </h3>

              <p className="text-slate-300 text-lg">
                IT Support & Assistance
              </p>

            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="
                bg-slate-900/70
                border
                border-orange-500/20
                rounded-3xl
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
              "
            >

              <h3
                className="
                  text-4xl
                  font-black
                  text-orange-400
                  mb-3
                "
              >
                AI
              </h3>

              <p className="text-slate-300 text-lg">
                Driven Smart Solutions
              </p>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default AboutPreview;