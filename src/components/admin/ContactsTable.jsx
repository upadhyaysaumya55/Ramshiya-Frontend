import { useEffect, useState } from "react";

import axios from "axios";

function ContactsTable() {

  const [contacts, setContacts] =
    useState([]);

  // ====================================
  // FETCH CONTACTS
  // ====================================

  const fetchContacts = async () => {

    try {

      const token =
        localStorage.getItem(
          "adminToken"
        );

      const response = await axios.get(

        `${import.meta.env.VITE_API_URL}/api/admin/contacts`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      setContacts(
        response.data.contacts
      );

    } catch (error) {

      console.log(error);

    }

  };

  // ====================================
  // DELETE CONTACT
  // ====================================

  const deleteContact = async (id) => {

    try {

      const token =
        localStorage.getItem(
          "adminToken"
        );

      await axios.delete(

        `${import.meta.env.VITE_API_URL}/api/admin/contacts/${id}`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      fetchContacts();

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchContacts();

  }, []);

  return (

    <div>

      <div className="mb-8">

        <p className="text-orange-400 uppercase tracking-[6px] mb-2">
          Contact Forms
        </p>

        <h2 className="text-4xl font-black">
          Contact Submissions
        </h2>

      </div>

      <div className="overflow-x-auto rounded-3xl border border-orange-500/10 bg-slate-900/60">

        <table className="w-full min-w-[900px]">

          <thead className="bg-orange-500">

            <tr>

              <th className="p-5 text-left">
                Name
              </th>

              <th className="p-5 text-left">
                Email
              </th>

              <th className="p-5 text-left">
                Phone
              </th>

              <th className="p-5 text-left">
                Company
              </th>

              <th className="p-5 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {contacts.map((item) => (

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
                  {item.phone}
                </td>

                <td className="p-5">
                  {item.company}
                </td>

                <td className="p-5">

                  <button
                    onClick={() =>
                      deleteContact(item._id)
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

export default ContactsTable;