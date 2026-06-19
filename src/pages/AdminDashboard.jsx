import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import ContactsTable from "../components/admin/ContactsTable";
import InternshipTable from "../components/admin/InternshipTable";

function AdminDashboard() {
  useEffect(() => {
    document.title = "Admin | Ramshiya";
  }, []);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("contacts");

  // ====================================
  // LOGOUT
  // ====================================

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <section className="min-h-screen bg-[#020617] text-white">

      {/* HEADER */}

      <div className="border-b border-orange-500/10 bg-slate-900/70 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">

          <div>
            <p className="text-orange-400 uppercase tracking-[6px] text-sm font-semibold">
              Ramshiya Admin
            </p>

            <h1 className="text-3xl md:text-4xl font-black">
              Dashboard
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="
              px-6
              py-3
              rounded-xl
              bg-orange-500
              hover:bg-orange-600
              font-semibold
              transition
            "
          >
            Logout
          </button>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">

        {/* DASHBOARD CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          <div className="bg-slate-900 border border-orange-500/10 rounded-2xl p-6">

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Contact Forms
            </p>

            <h2 className="text-4xl font-black mt-2 text-orange-400">
              CRM
            </h2>

            <p className="text-slate-400 mt-2">
              Manage contact form submissions
            </p>

          </div>

          <div className="bg-slate-900 border border-orange-500/10 rounded-2xl p-6">

            <p className="text-slate-400 text-sm uppercase tracking-wider">
              Internship Applications
            </p>

            <h2 className="text-4xl font-black mt-2 text-orange-400">
              HR
            </h2>

            <p className="text-slate-400 mt-2">
              Manage internship applications
            </p>

          </div>

        </div>

        {/* TABS */}

        <div className="flex flex-wrap gap-4 mb-8">

          <button
            onClick={() => setActiveTab("contacts")}
            className={`
              px-6 py-3 rounded-xl font-semibold transition
              ${
                activeTab === "contacts"
                  ? "bg-orange-500 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }
            `}
          >
            Contact Forms
          </button>

          <button
            onClick={() => setActiveTab("internships")}
            className={`
              px-6 py-3 rounded-xl font-semibold transition
              ${
                activeTab === "internships"
                  ? "bg-orange-500 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }
            `}
          >
            Internship Applications
          </button>

        </div>

        {/* TAB CONTENT */}

        <div className="animate-fadeIn">

          {activeTab === "contacts" && (
            <ContactsTable />
          )}

          {activeTab === "internships" && (
            <InternshipTable />
          )}

        </div>

      </div>

    </section>
  );
}

export default AdminDashboard;