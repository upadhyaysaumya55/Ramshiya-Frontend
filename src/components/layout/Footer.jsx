import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import {
  FaArrowUp,
} from "react-icons/fa";

import logo from "../../assets/images/logo-dark.png";

function Footer() {

  const navigate = useNavigate();

  const scrollToTop = () => {

    window.scrollTo({

      top: 0,

      behavior: "smooth",

    });

  };

  return (

    <footer className="bg-[#020617] border-t border-orange-500/10 mt-20 overflow-hidden relative">

      {/* ORANGE GLOW */}

      <div
        className="
          absolute
          bottom-0
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[700px]
          bg-orange-500/10
          blur-[150px]
          rounded-full
          pointer-events-none
        "
      ></div>

      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-20
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-12
          relative
          z-10
        "
      >

        {/* COMPANY INFO */}

        <div>

          <img
            src={logo}
            alt="Ramshiya Logo"
            className="
              h-16
              mb-6
              object-contain
            "
          />

          <p
            className="
            text-white
              leading-9
              text-xl
              font-bold
              mb-8
              tracking-wide
            "
          >
            Driving Digital Transformation 
            <br/>
            with Smart IT Solutions
          </p>
            <button 
            onClick={() => navigate("/contact")} 
            className="
            mt-6
            px-6
            py-3
            rounded-full
          bg-orange-500
          hover:bg-orange-600
            transition
            font-semibold
          text-white
          "
          >
            Book Free Consultation
            </button>

        </div>

        {/* QUICK LINKS */}

        <div>

          <h3
            className="
              text-2xl
              font-black
              text-white
              mb-8
            "
          >
            Quick Links
          </h3>

          <div className="flex flex-col gap-5">

            <Link
              to="/"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Home
            </Link>

            <Link
              to="/about"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              About
            </Link>

            <Link
              to="/services"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Services
            </Link>

            <Link
              to="/industries"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Industries
            </Link>

            <Link
              to="/contact"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Contact
            </Link>

            <Link 
            to="/privacy-policy"
            className="
          text-slate-400
          hover:text-orange-400
            transition-all
            duration-300
            text-lg
            hover:translate-x-1
            "
            >
              Privacy Policy
            </Link>

          </div>

        </div>

        {/* SERVICES */}

        <div>

          <h3
            className="
              text-2xl
              font-black
              text-white
              mb-8
            "
          >
            Services
          </h3>

          <div className="flex flex-col gap-5">

            <Link
              to="/services#managed-it"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Managed IT Services
            </Link>

            <Link
              to="/services#ai-helpdesk"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              AI IT Helpdesk
            </Link>

            <Link
              to="/services#network-solutions"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Network Solutions
            </Link>

            <Link
              to="/internship"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Industrial Internship
            </Link>

            <Link
              to="/services#laptop-service"
              className="
                text-slate-400
                hover:text-orange-400
                transition-all
                duration-300
                text-lg
                hover:translate-x-1
              "
            >
              Laptop as a Service
            </Link>

          </div>

        </div>

        {/* CONTACT */}

        <div>

          <h3
            className="
              text-2xl
              font-black
              text-white
              mb-8
            "
          >
            Contact
          </h3>

          <div className="space-y-6">

            <div
              className="
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-3xl
                p-5
                backdrop-blur-xl
              "
            >

              <p className="text-orange-400 font-semibold mb-2">
                Address
              </p>

              <p className="text-slate-400 leading-8">
                Plot no 149, S Block,
                Maurya Garden,
                Uttam Nagar New Delhi
              </p>

            </div>

            <div
              className="
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-3xl
                p-5
                backdrop-blur-xl
              "
            >

              <p className="text-orange-400 font-semibold mb-2">
                Phone
              </p>

              <p className="text-slate-400">
                +91 9971268483
              </p>

            </div>

            <div
              className="
                bg-slate-900/70
                border
                border-orange-500/10
                rounded-3xl
                p-5
                backdrop-blur-xl
              "
            >

              <p className="text-orange-400 font-semibold mb-2">
                Email
              </p>

              <p className="text-slate-400 break-all">
                info@ramshiya.com
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}

      <div
        className="
          border-t
          border-orange-500/10
          py-6
          relative
          z-10
        "
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-5
          "
        >

          <p className="text-slate-500 text-center md:text-left">

            © 2026 Ramshiya Technologies Pvt Ltd.
            All rights reserved.

          </p>

          {/* SCROLL TOP */}

          <button
            onClick={scrollToTop}
            className="
              w-14
              h-14
              rounded-2xl
              bg-gradient-to-r
              from-orange-500
              to-orange-600
              hover:from-orange-400
              hover:to-orange-500
              flex
              items-center
              justify-center
              text-white
              text-xl
              transition-all
              duration-300
              hover:scale-110
              shadow-[0_0_30px_rgba(249,115,22,0.3)]
            "
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;