import { motion } from "framer-motion";

const industries = [
  {
    title: "Domain Registration & Website Creation",
    description:
      "Ramshiya Technologies Pvt Ltd is a leading IT services company offering a wide range of services, including domain registration, website creation, and business email migration (Ramshiya WebPro Pack). We strive to provide tailored solutions to meet the unique needs of our clients. Our team is dedicated to delivering high-quality IT consultancy and services to help businesses thrive in the digital landscape.",
    icon: "🌐",
  },

  {
    title: "Industrial Internship with Live Project Experience",
    description:
      "At Ramshiya Technologies Pvt Ltd, we offer industrial internships with live project experience based on the skill set and area of interest. Our hands-on industry internship comes with certification, providing valuable learning opportunities for aspiring IT professionals. We are committed to nurturing talent and bridging the gap between academia and industry.",
    icon: "🎓",
  },

  {
    title: "AI-Driven IT Helpdesk & Managed IT Services",
    description:
      "With our AI-driven IT helpdesk and managed IT services, we ensure seamless IT support for businesses. Our virtual CIO, network and infrastructure design and implementation, and LAAS (Laptop as a Service) offerings are designed to optimize operational efficiency and enhance overall productivity. We understand the evolving technology landscape and offer proactive solutions to address diverse IT challenges.",
    icon: "🤖",
  },

  {
    title: "Client-Centric IT Support & Services",
    description:
      "Ramshiya Technologies Pvt Ltd is dedicated to providing client-centric IT support and services tailored to the specific needs of each organization. Our comprehensive range of services includes network and infrastructure design, IT support, managed IT services, and virtual CIO. We prioritize understanding the unique requirements of our clients and delivering customized solutions to drive their business growth.",
    icon: "💼",
  },

  {
    title: "Innovative IT Solutions For Modern Age",
    description:
      "We are committed to offering innovative IT solutions to adapt to the rapidly changing business landscape. Our expertise spans across various industries, enabling us to address the complex IT requirements of the modern age. With a focus on cutting-edge technologies and strategic IT consulting, we empower businesses to stay ahead of the curve and achieve sustainable success.",
    icon: "🚀",
  },
];

function IndustriesPreview() {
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
          w-[800px]
          h-[800px]
          bg-orange-500/10
          blur-[150px]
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
            Industries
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
            IT Consultancy &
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
              Services For Your Business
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
            Delivering innovative IT consultancy, AI-powered
            support systems, infrastructure solutions, and
            enterprise services tailored for modern businesses.
          </p>

        </motion.div>

        {/* INDUSTRY CARDS */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {industries.map((industry, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
              }}
              className="
                relative
                group
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-[32px]
                p-8
                backdrop-blur-xl
                overflow-hidden
                transition-all
                duration-500
                hover:border-orange-500/40
                hover:shadow-[0_0_40px_rgba(249,115,22,0.15)]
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
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              ></div>

              <div className="relative z-10">

                {/* ICON */}

                <div
                  className="
                    w-20
                    h-20
                    rounded-3xl
                    bg-orange-500/10
                    border
                    border-orange-500/20
                    flex
                    items-center
                    justify-center
                    text-4xl
                    mb-8
                    shadow-[0_0_25px_rgba(249,115,22,0.15)]
                  "
                >
                  {industry.icon}
                </div>

                {/* TITLE */}

                <h3
                  className="
                    text-2xl
                    md:text-3xl
                    font-black
                    text-white
                    leading-tight
                    mb-6
                  "
                >
                  {industry.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  className="
                    text-slate-400
                    leading-9
                    text-lg
                  "
                >
                  {industry.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default IndustriesPreview;