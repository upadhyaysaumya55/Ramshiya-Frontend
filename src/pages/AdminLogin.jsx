import { useEffect } from "react";
import { useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

function AdminLogin() {
  useEffect(() => {
    document.title = "Admin Login | Ramshiya";
  }, []);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    email: "",

    password: "",

  });

  const [loading, setLoading] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  // ====================================
  // HANDLE INPUT
  // ====================================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  // ====================================
  // HANDLE LOGIN
  // ====================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setErrorMessage("");

      const response = await axios.post(

        `${import.meta.env.VITE_API_URL}/api/auth/login`,

        formData

      );

      // SAVE TOKEN

      localStorage.setItem(

        "adminToken",

        response.data.token

      );

      // REDIRECT

      navigate("/admin/dashboard");

    } catch (error) {

      setErrorMessage(

        error.response?.data?.message ||

        "Login Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <section className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      {/* GLOW */}

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-500/20 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-400/20 blur-[140px] rounded-full"></div>

      <motion.div

        initial={{
          opacity: 0,
          y: 50,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        className="
          relative
          z-10

          w-full
          max-w-lg

          bg-slate-900/70

          border
          border-orange-500/10

          backdrop-blur-2xl

          rounded-[40px]

          p-8
          md:p-12
        "
      >

        <div className="text-center mb-10">

          <p className="text-orange-400 uppercase tracking-[8px] mb-4 font-semibold">
            Admin Panel
          </p>

          <h1 className="text-4xl md:text-5xl font-black text-white">
            Admin Login
          </h1>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* EMAIL */}

          <div>

            <label className="block mb-3 text-lg font-semibold text-white">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              required
              className="
                w-full
                h-16
                px-6

                rounded-2xl

                bg-white/5

                border
                border-orange-500/10

                outline-none

                focus:border-orange-500
              "
            />

          </div>

          {/* PASSWORD */}

          <div>

            <label className="block mb-3 text-lg font-semibold text-white">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              className="
                w-full
                h-16
                px-6

                rounded-2xl

                bg-white/5

                border
                border-orange-500/10

                outline-none

                focus:border-orange-500
              "
            />

          </div>

          {/* ERROR */}

          {errorMessage && (

            <p className="text-red-400 text-lg">

              {errorMessage}

            </p>

          )}

          {/* BUTTON */}

          <button
            type="submit"
            className="
              w-full
              h-16

              rounded-2xl

              bg-gradient-to-r
              from-orange-500
              to-orange-600

              hover:from-orange-400
              hover:to-orange-500

              text-white
              text-xl
              font-bold

              transition-all
              duration-300
            "
          >

            {loading
              ? "Logging In..."
              : "Login"}

          </button>

        </form>

      </motion.div>

    </section>
  );
}

export default AdminLogin;