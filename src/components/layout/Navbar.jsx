import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
} from "lucide-react";

import Container from "../common/Container";
import logo from "../../assets/images/logo.png";
import searchData from "../../data/searchData";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Industries", path: "/industries" },
  { name: "Why Choose Us", path: "/why-choose-us" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [results, setResults] = useState([]);

  // ====================================
  // HANDLE SEARCH
  // ====================================

  const handleSearch = (value) => {

    setSearchTerm(value);

    if (!value.trim()) {

      setResults([]);

      return;

    }

    const filtered = searchData.filter((item) =>

      item.title
        .toLowerCase()
        .includes(value.toLowerCase())

      ||

      item.description
        .toLowerCase()
        .includes(value.toLowerCase())

    );

    setResults(filtered);

  };

  return (

    <header 
    className="
    fixed
    top-0
    left-0
    w-full
    z-[9999]
    border-b
    border-orange-500/10
    bg-white
    shadow-sm
    "
    >

      <Container>

        <nav className="h-20 flex items-center justify-between">

          {/* LOGO */}

          <Link
            to="/"
            className="flex items-center shrink-0"
          >

            <img
              src={logo}
              alt="Ramshiya"
              className="
                w-12
                sm:w-14
                xl:w-16
                object-contain
                hover:scale-105
                transition-all
                duration-300
              "
            />

          </Link>

          {/* DESKTOP MENU */}

          <div
            className="
              hidden
              xl:flex
              items-center
              gap-10
            "
          >

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                className="
                  relative
                  text-slate-800
                  font-semibold
                  tracking-wide
                  transition-all
                  duration-300
                  hover:text-orange-500

                  after:absolute
                  after:left-0
                  after:-bottom-2
                  after:h-[2px]
                  after:w-0
                  after:bg-orange-500
                  after:transition-all
                  after:duration-300

                  hover:after:w-full
                "
              >
                {link.name}
              </NavLink>

            ))}

          </div>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-4">

            {/* SEARCH BUTTON */}

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="
                hidden
                xl:flex

                items-center
                justify-center

                w-12
                h-12

                rounded-full

                border
                border-orange-500/20

                text-slate-800

                hover:bg-orange-500
                hover:text-white
                hover:scale-105

                transition-all
                duration-300
              "
            >
              <Search size={20} />
            </button>

            {/* CTA BUTTON */}

            <Link
              to="/contact"
              className="
                hidden
                lg:flex
                items-center
                justify-center

                px-7
                py-3.5

                rounded-full

                bg-gradient-to-r
                from-orange-500
                to-orange-600

                text-white
                font-semibold

                shadow-lg
                shadow-orange-500/20

                hover:scale-105
                hover:shadow-orange-500/40

                transition-all
                duration-300
              "
            >
              Get Started
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                xl:hidden
                text-slate-900
                p-2
              "
            >
              {isOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

          </div>

        </nav>

      </Container>

      {/* SEARCH BAR */}

      <div
        className={`
          transition-all
          duration-500

          ${
            searchOpen
              ? "max-h-[700px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >

        <div
          className="
            bg-white
            border-t
            border-orange-500/10
            relative
            z-[9999]
          "
        >

          <Container>

            <div className="py-6 overflow-visible">

              <div
                className="
                  relative
                  max-w-3xl
                  mx-auto
                  z-[9999]
                "
              >

                <Search
                  size={22}
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-orange-500
                    z-10
                  "
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) =>
                    handleSearch(e.target.value)
                  }
                  placeholder="Search services, solutions, internship..."
                  className="
                    w-full
                    h-16
                    pl-14
                    pr-6

                    rounded-2xl

                    border
                    border-orange-500/20

                    bg-orange-50/50

                    text-slate-800

                    outline-none

                    focus:border-orange-500
                    focus:ring-4
                    focus:ring-orange-500/10

                    transition-all
                    duration-300
                  "
                />

                {/* SEARCH RESULTS */}

                {searchTerm && (

                  <div
                    className="
                      absolute
                      top-20
                      left-0
                      w-full

                      bg-white

                      border
                      border-orange-500/10

                      rounded-2xl

                      shadow-2xl

                      overflow-hidden

                      z-[99999]
                    "
                  >

                    {results.length > 0 ? (

                      results.map((item, index) => (

                        <Link
                          key={index}
                          to={item.link}
                          onClick={() => {

                            setSearchTerm("");

                            setResults([]);

                            setSearchOpen(false);

                          }}
                          className="
                            block
                            p-5

                            border-b
                            border-orange-500/5

                            hover:bg-orange-50

                            transition-all
                            duration-300
                          "
                        >

                          <h3
                            className="
                              text-slate-800
                              font-semibold
                              mb-1
                            "
                          >
                            {item.title}
                          </h3>

                          <p
                            className="
                              text-sm
                              text-slate-500
                            "
                          >
                            {item.description}
                          </p>

                        </Link>

                      ))

                    ) : (

                      <div
                        className="
                          p-5
                          text-slate-500
                        "
                      >
                        No results found
                      </div>

                    )}

                  </div>

                )}

              </div>

            </div>

          </Container>

        </div>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`
          xl:hidden
          overflow-hidden
          transition-all
          duration-500

          ${
            isOpen
              ? "max-h-[700px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >

        <div
          className="
            border-t
            border-orange-500/10
            bg-white
          "
        >

          <Container>

            <div
              className="
                py-6
                flex
                flex-col
                gap-5
              "
            >

              {/* MOBILE SEARCH */}

              <div className="relative mb-2">

                <Search
                  size={20}
                  className="
                    absolute
                    left-4
                    top-5
                    text-orange-500
                  "
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) =>
                    handleSearch(e.target.value)
                  }
                  placeholder="Search..."
                  className="
                    w-full
                    h-14
                    pl-12
                    pr-4

                    rounded-2xl

                    border
                    border-orange-500/20

                    bg-orange-50/50

                    outline-none

                    focus:border-orange-500
                  "
                />

                {/* MOBILE SEARCH RESULTS */}

                {searchTerm && (

                  <div
                    className="
                      mt-3

                      bg-white

                      border
                      border-orange-500/10

                      rounded-2xl

                      shadow-xl

                      overflow-hidden

                      z-[99999]
                    "
                  >

                    {results.length > 0 ? (

                      results.map((item, index) => (

                        <NavLink
                          key={index}
                          to={item.link}
                          onClick={() => {

                            setSearchTerm("");

                            setResults([]);

                            setIsOpen(false);

                          }}
                          className="
                            block
                            p-4

                            border-b
                            border-orange-500/5

                            hover:bg-orange-50

                            transition-all
                          "
                        >

                          <h3
                            className="
                              text-slate-800
                              font-semibold
                              mb-1
                            "
                          >
                            {item.title}
                          </h3>

                          <p
                            className="
                              text-sm
                              text-slate-500
                            "
                          >
                            {item.description}
                          </p>

                        </NavLink>

                      ))

                    ) : (

                      <div
                        className="
                          p-4
                          text-slate-500
                        "
                      >
                        No results found
                      </div>

                    )}

                  </div>

                )}

              </div>

              {navLinks.map((link) => (

                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="
                    text-slate-800
                    hover:text-orange-500
                    transition-all
                    duration-300
                    text-lg
                    font-semibold
                  "
                >
                  {link.name}
                </Link>

              ))}

              {/* MOBILE CTA */}

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="
                  mt-3
                  w-full
                  text-center

                  bg-gradient-to-r
                  from-orange-500
                  to-orange-600

                  text-white

                  py-4
                  rounded-2xl

                  font-semibold

                  shadow-lg
                  shadow-orange-500/20
                "
              >
                Get Started
              </Link>

            </div>

          </Container>

        </div>

      </div>

    </header>
  );
};

export default Navbar;