import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { services } from "../data/servicesData.jsx";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

const ServicePreview = () => {

  const { slug } = useParams();

  const service = services.find(
    (item) => item.slug === slug
  );
  
  useEffect(() => {

  if (service) {

    document.title =
      `${service.title} | Ramshiya Technologies`;

  }

}, [service]);


  if (!service) {
    return (
      <div className="
        min-h-screen
        bg-[#020617]
        text-orange-500
        flex
        items-center
        justify-center
        text-4xl
        md:text-5xl
        font-bold
      ">
        Service Not Found
      </div>
    );
  }

  return (
    <>
    <Helmet>

    <title>
      {service.title} | Ramshiya Technologies
    </title>

    <meta
      name="description"
      content={
        service.shortDescription
      }
    />

    <meta
      name="keywords"
      content={
        `${service.title},
        Ramshiya Technologies,
        IT Services,
        Software Development,
        Cloud Solutions,
        AI Solutions`
      }
    />

  </Helmet>
      <Navbar />

      <section className="
        min-h-screen
        bg-[#020617]
        pt-32
        pb-24
      ">

        <div className="
          max-w-6xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
        ">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
              bg-[#0f172a]
              rounded-[40px]
              overflow-hidden
              shadow-[0_20px_80px_rgba(249,115,22,0.18)]
              border
              border-orange-500/20
            "
          >

            {/* HERO SECTION */}

            <div className="
              relative
              bg-gradient-to-r
              from-[#ea580c]
              via-[#f97316]
              to-[#fb923c]
              px-6
              md:px-16
              py-20
              md:py-28
              text-center
              overflow-hidden
            ">

              {/* Glow Effects */}

              <div className="
                absolute
                top-0
                left-0
                w-72
                h-72
                bg-white/10
                rounded-full
                blur-3xl
              "></div>

              <div className="
                absolute
                bottom-0
                right-0
                w-72
                h-72
                bg-yellow-300/10
                rounded-full
                blur-3xl
              "></div>

              {/* Icon */}

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="
                  relative
                  z-10
                  w-24
                  h-24
                  mx-auto
                  rounded-3xl
                  bg-white/20
                  border
                  border-white/30
                  backdrop-blur-xl
                  flex
                  items-center
                  justify-center
                  text-5xl
                  mb-10
                  shadow-2xl
                "
              >
                {service.icon}
              </motion.div>

              {/* Title */}

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="
                  relative
                  z-10
                  text-4xl
                  sm:text-5xl
                  md:text-7xl
                  font-black
                  text-white
                  leading-tight
                "
              >
                {service.title}
              </motion.h1>

            </div>

            {/* CONTENT */}

            <div className="
              px-6
              md:px-16
              py-16
              md:py-20
            ">

              {/* SHORT DESCRIPTION */}

              <p className="
                text-orange-200
                text-lg
                md:text-2xl
                leading-10
                font-medium
                mb-12
              ">
                {service.shortDescription}
              </p>

              {/* FULL DESCRIPTION */}

              <p className="
                text-slate-300
                text-lg
                md:text-xl
                leading-10
                mb-20
              ">
                {service.fullDescription}
              </p>

              {/* SECTIONS */}

              {service.sections?.map((section, index) => (

                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="mb-20"
                >

                  {/* Heading */}

                  <h2 className="
                    text-3xl
                    md:text-5xl
                    font-black
                    text-[#f97316]
                    mb-10
                    leading-tight
                  ">
                    {section.heading}
                  </h2>

                  {/* Content */}

                  {section.content && (

                    <p className="
                      text-slate-300
                      text-lg
                      md:text-xl
                      leading-10
                      mb-12
                    ">
                      {section.content}
                    </p>

                  )}

                  {/* Points */}

                  {section.points && (

                    <ul className="space-y-6">

                      {section.points.map((point, i) => (

                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className="
                            flex
                            items-start
                            gap-5
                            bg-white/5
                            border
                            border-orange-500/20
                            backdrop-blur-xl
                            rounded-2xl
                            p-5
                            hover:shadow-lg
                            hover:-translate-y-1
                            transition-all
                            duration-300
                          "
                        >

                          <span className="
                            text-[#f97316]
                            text-2xl
                            font-bold
                            mt-1
                          ">
                            ✓
                          </span>

                          <span className="
                            text-white
                            text-lg
                            md:text-xl
                            leading-9
                            font-medium
                          ">
                            {point}
                          </span>

                        </motion.li>

                      ))}

                    </ul>

                  )}

                  {/* Detailed Points */}

                  {section.detailedPoints && (

                    <div className="space-y-10 mt-10">

                      {section.detailedPoints.map((item, i) => (

                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          viewport={{ once: true }}
                          className="
                            bg-white/5
                            backdrop-blur-xl
                            border-l-[6px]
                            border-[#f97316]
                            rounded-2xl
                            p-8
                            shadow-md
                          "
                        >

                          <h3 className="
                            text-2xl
                            md:text-3xl
                            font-bold
                            text-[#f97316]
                            mb-4
                          ">
                            {item.title}
                          </h3>

                          <p className="
                            text-slate-300
                            text-lg
                            leading-9
                          ">
                            {item.description}
                          </p>

                        </motion.div>

                      ))}

                    </div>

                  )}

                </motion.div>

              ))}

              {/* HIGHLIGHTS */}

              <div className="mt-24">

                <h2 className="
                  text-3xl
                  md:text-5xl
                  font-black
                  text-[#f97316]
                  mb-12
                ">
                  Key Highlights
                </h2>

                <div className="
                  grid
                  sm:grid-cols-2
                  lg:grid-cols-3
                  gap-8
                ">

                  {service.highlights.map((item, index) => (

                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{
                        y: -10,
                        scale: 1.03
                      }}
                      className="
                        bg-gradient-to-br
                        from-white/5
                        to-white/[0.03]
                        border
                        border-orange-500/20
                        backdrop-blur-xl
                        rounded-3xl
                        p-8
                        hover:shadow-[0_20px_50px_rgba(249,115,22,0.2)]
                        transition-all
                        duration-500
                      "
                    >

                      <div className="
                        flex
                        items-center
                        gap-4
                      ">

                        <div className="
                          w-12
                          h-12
                          rounded-full
                          bg-[#f97316]
                          text-white
                          flex
                          items-center
                          justify-center
                          text-xl
                          font-bold
                          shadow-lg
                        ">
                          ✓
                        </div>

                        <span className="
                          text-lg
                          md:text-xl
                          font-bold
                          text-white
                        ">
                          {item}
                        </span>

                      </div>

                    </motion.div>

                  ))}

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default ServicePreview;