import React, { useState } from "react";
import { assets } from "../assets/assets";

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false);

  const [userData, setUserData] = useState({
    name: "Joy Rajbongshi",
    image: assets.profile_pic,
    email: "joy1234@gmail.com",
    phone: "+880 1234-567890",
    address: "Dhaka, Bangladesh",
    gender: "Male",
    dob: "2000-01-01",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="h-40 bg-indigo-600"></div>

        <div className="px-8 pb-10">
          {/* Profile Image */}
          <div className="-mt-20 mb-6 flex justify-center sm:justify-start">
            <img
              src={userData.image}
              alt={userData.name}
              className="w-36 h-36 rounded-full border-4 border-white shadow-xl object-cover bg-white"
            />
          </div>

          {/* Name */}
          {isEdit ? (
            <input
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="w-full text-4xl font-bold text-gray-800 border-b-2 border-indigo-500 outline-none pb-2 mb-6"
            />
          ) : (
            <h1 className="text-4xl font-bold text-gray-800 mb-6">
              {userData.name}
            </h1>
          )}

          <hr className="mb-8" />

          {/* Contact Information */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-indigo-600 mb-6">
              Contact Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 mb-1">Email Address</p>
                <p className="text-gray-800 font-medium break-all">
                  {userData.email}
                </p>
              </div>

              <div>
                <p className="text-gray-500 mb-1">Phone Number</p>
                {isEdit ? (
                  <input
                    type="text"
                    value={userData.phone}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">
                    {userData.phone}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <p className="text-gray-500 mb-1">Address</p>
                {isEdit ? (
                  <textarea
                    rows="3"
                    value={userData.address}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:border-indigo-500 resize-none"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">
                    {userData.address}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Basic Information */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-indigo-600 mb-6">
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500 mb-1">Gender</p>
                {isEdit ? (
                  <select
                    value={userData.gender}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        gender: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:border-indigo-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-gray-800 font-medium">
                    {userData.gender}
                  </p>
                )}
              </div>

              <div>
                <p className="text-gray-500 mb-1">Date of Birth</p>
                {isEdit ? (
                  <input
                    type="date"
                    value={userData.dob}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        dob: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-2 border rounded-lg outline-none focus:border-indigo-500"
                  />
                ) : (
                  <p className="text-gray-800 font-medium">
                    {userData.dob}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Action Button */}
          <button
            onClick={() => setIsEdit(!isEdit)}
            className="px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all duration-300 shadow-lg"
          >
            {isEdit ? "Save Information" : "Edit Profile"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;