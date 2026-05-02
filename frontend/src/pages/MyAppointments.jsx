import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const MyAppointments = () => {
  const { doctors } = useContext(AppContext);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          My Appointments
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your upcoming appointments easily.
        </p>
      </div>

      {/* Appointment List */}
      <div className="space-y-6">
        {doctors.slice(0, 2).map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="flex flex-col md:flex-row">
              {/* Doctor Image */}
              <div className="md:w-52 bg-indigo-50 flex items-center justify-center p-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-36 h-36 object-cover rounded-2xl"
                />
              </div>

              {/* Doctor Details */}
              <div className="flex-1 p-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {item.name}
                </h2>

                <p className="text-[#5F6FFF] font-medium mt-1">
                  {item.speciality}
                </p>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <div>
                    <p className="font-semibold text-gray-700">Address</p>
                    <p>{item.address.line1}</p>
                    <p>{item.address.line2}</p>
                  </div>

                  <p>
                    <span className="font-semibold text-gray-700">
                      Date & Time:
                    </span>{' '}
                    25 July, 2026 | 8:30 PM
                  </p>

                  <p>
                    <span className="font-semibold text-gray-700">
                      Fee:
                    </span>{' '}
                    ${item.fees}
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="md:w-56 p-6 bg-gray-50 flex flex-col justify-center gap-3">
                <button className="w-full py-3 bg-[#5F6FFF] text-white rounded-xl font-medium hover:bg-[#4b5cf0] transition-all">
                  Pay Online
                </button>

                <button className="w-full py-3 border border-red-500 text-red-500 rounded-xl font-medium hover:bg-red-500 hover:text-white transition-all">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {doctors.length === 0 && (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-gray-700">
            No Appointments Yet
          </h2>
          <p className="text-gray-500 mt-2">
            Your booked appointments will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;