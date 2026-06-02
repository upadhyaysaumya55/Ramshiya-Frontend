import { Link } from "react-router-dom";
import { services } from "../../data/servicesData.jsx";
import { motion } from "framer-motion";

const ServicesPreview = () => {
  return (
    <section className="bg-[#020617] py-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADING SECTION */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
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
            Our Services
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
            Smart IT Solutions
            <br />

            <span
              className="
                bg-gradient-to-r
                from-orange-400
                to-orange-600
                bg-clip-text
                text-transparent
              "
            >
              For Modern Businesses
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              text-slate-300
              text-lg
              max-w-4xl
              mx-auto
              leading-10
            "
          >
            At Ramshiya, we are dedicated to providing top-notch
            services to meet your IT needs. From IT support to
            infrastructure design, our expert solutions are tailored
            to your business requirements.
          </p>

        </motion.div>

        {/* SERVICES GRID */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
              }}
              className="
                group
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-[32px]
                p-8
                backdrop-blur-xl
                hover:border-orange-500/40
                transition-all
                duration-500
                overflow-hidden
                relative
                flex
                flex-col
                justify-between
                min-h-[540px]
              "
            >

              {/* ORANGE GLOW */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-orange-500/10
                  to-orange-600/5
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                "
              ></div>

              {/* CONTENT */}

              <div className="relative z-10">

                {/* ICON */}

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
                    text-5xl
                    mb-8
                    shadow-[0_0_30px_rgba(249,115,22,0.15)]
                  "
                >
                  {service.icon}
                </div>

                {/* TITLE */}

                <h3
                  className="
                    text-3xl
                    font-black
                    text-white
                    leading-tight
                    mb-6
                  "
                >
                  {service.title}
                </h3>

                {/* SHORT DESCRIPTION */}

                <p
                  className="
                    text-slate-400
                    text-lg
                    leading-8
                    mb-10
                  "
                >
                  {service.shortDescription}
                </p>

              </div>

              {/* BUTTON */}

              <Link
                to={`/services/${service.slug}`}
                className="
                  relative
                  z-10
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
                  px-7
                  py-4
                  rounded-full
                  font-semibold
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-[0_0_30px_rgba(249,115,22,0.35)]
                  w-fit
                "
              >
                Learn More →
              </Link>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default ServicesPreview;