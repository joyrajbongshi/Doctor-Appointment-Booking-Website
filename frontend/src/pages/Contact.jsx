import React from "react";

const Contact = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-20 py-12">

      {/* Title */}
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-10">
        CONTACT US
      </h1>

      {/* Form Box */}
      <div className="max-w-3xl mx-auto border border-gray-200 rounded-xl p-6 shadow-sm bg-white">

        <p className="text-center text-gray-500 mb-6">
          We would like to hear from you
        </p>

        <form className="flex flex-col gap-4">

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-200 p-3 rounded-md outline-none focus:border-indigo-400"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-200 p-3 rounded-md outline-none focus:border-indigo-400"
          />

          {/* Message */}
          <textarea
            rows="6"
            placeholder="Your Message"
            className="border border-gray-200 p-3 rounded-md outline-none focus:border-indigo-400"
          />

          {/* Button */}
          <button
            type="submit"
            className="bg-indigo-500 text-white py-3 rounded-md hover:bg-indigo-600 transition-all"
          >
            Send Message
          </button>

        </form>
      </div>

      {/* Subscribe Section */}
      <div className="max-w-3xl mx-auto mt-10 text-center border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-medium text-gray-700">
          Subscribe to our mailing list
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 border border-gray-200 p-3 rounded-md outline-none focus:border-indigo-400"
          />
          <button className="bg-gray-800 text-white px-6 py-3 rounded-md hover:bg-gray-900">
            Subscribe
          </button>
        </div>
      </div>

    </div>
  );
};

export default Contact;