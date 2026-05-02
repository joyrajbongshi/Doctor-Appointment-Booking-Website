import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate, useParams } from "react-router-dom";

const Doctors = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!doctors) return;

    if (speciality) {
      const filteredDoctors = doctors.filter(
        (doc) =>
          doc.speciality.toLowerCase() === speciality.toLowerCase()
      );
      setFilterDoc(filteredDoctors);
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality]);

  const specialities = [
    "General Physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="px-4 sm:px-10 py-8">
      <p className="text-gray-600 text-lg">
        Browse through the doctors specialist.
      </p>

      <div className="flex flex-col sm:flex-row items-start gap-6 mt-6">
        {/* Sidebar */}
        <div className="flex flex-col gap-4 text-sm text-gray-700">
          {specialities.map((spec, index) => (
            <button
              key={index}
              onClick={() =>
                speciality === spec
                  ? navigate("/doctors")
                  : navigate(`/doctors/${spec}`)
              }
              className={`w-full sm:w-60 text-left px-4 py-3 border rounded-lg transition-all duration-300 ${
                speciality === spec
                  ? "bg-indigo-100 border-indigo-500 text-indigo-700"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filterDoc?.map((item) => (
            <div
              key={item._id || item.id}
              onClick={() => {
                navigate(`/appointment/${item._id || item.id}`);
                window.scrollTo(0, 0);
              }}
              className="border border-blue-200 rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <img
                className="w-full h-64 object-cover bg-blue-50"
                src={item.image}
                alt={item.name}
              />

              <div className="p-4">
                <div className="flex items-center gap-2 text-green-500 text-sm mb-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>Available</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-600">
                  {item.speciality}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;