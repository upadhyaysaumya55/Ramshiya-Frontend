import { useEffect, useState } from "react";

import axios from "axios";

function InternshipTable() {

  const [internships, setInternships] =
    useState([]);

  // ====================================
  // FETCH INTERNSHIPS
  // ====================================

  const fetchInternships = async () => {

    try {

      const token =
        localStorage.getItem(
          "adminToken"
        );

      const response = await axios.get(

        `${import.meta.env.VITE_API_URL}/api/admin/internships`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      setInternships(
        response.data.internships
      );

    } catch (error) {

      console.log(error);

    }

  };

  // ====================================
  // DELETE INTERNSHIP
  // ====================================

  const deleteInternship = async (
    id
  ) => {

    try {

      const token =
        localStorage.getItem(
          "adminToken"
        );

      await axios.delete(

        `${import.meta.env.VITE_API_URL}/api/admin/internships/${id}`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      fetchInternships();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchInternships();

  }, []);

  return (

    <div>

      <div className="mb-8">

        <p className="text-orange-400 uppercase tracking-[6px] mb-2">
          Internship Applications
        </p>

        <h2 className="text-4xl font-black">
          Internship Applicants
        </h2>

      </div>

      <div className="overflow-x-auto rounded-3xl border border-orange-500/10 bg-slate-900/60">

        <table className="w-full min-w-[1200px]">

          <thead className="bg-orange-500">

            <tr>

              <th className="p-5 text-left">
                Name
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                Course
              </th>

              <th className="p-5 text-left">
                Skills
              </th>

              <th className="p-5 text-left">
                Resume
              </th>

              <th className="p-5 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {internships.map((item) => (

              <tr
                key={item._id}
                className="border-t border-orange-500/10"
              >

                <td className="p-5">
                  {item.firstName} {item.lastName}
                </td>

                <td className="p-5">
                  {item.email}
                </td>

                <td className="p-5">
                  {item.course}
                </td>

                <td className="p-5">
                  {item.skills}
                </td>

                <td className="p-5">

                  <a
                    href={`${import.meta.env.VITE_API_URL}/${item.resume}`}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      px-4
                      py-2

                      rounded-lg

                      bg-orange-500

                      hover:bg-orange-600
                    "
                  >
                    View Resume
                  </a>

                </td>

                <td className="p-5">

                  <button
                    onClick={() =>
                      deleteInternship(item._id)
                    }
                    className="
                      px-4
                      py-2

                      rounded-lg

                      bg-red-500

                      hover:bg-red-600
                    "
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default InternshipTable;