import React, { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ALL DOCTORS", path: "/doctors" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-300">
      
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        className="w-44 cursor-pointer"
        src={assets.logo}
        alt="logo"
      />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `relative pb-1 transition-all ${
                isActive ? "text-[#5F6FFF]" : "hover:text-[#5F6FFF]"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Profile */}
        {token ? (
          <div className="relative group">
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src={assets.profile_pic}
                className="w-9 rounded-full"
                alt="profile"
              />
              <img
                src={assets.dropdown_icon}
                className="w-2.5"
                alt="dropdown"
              />
            </div>

            <div className="absolute right-0 top-10 hidden group-hover:block z-50">
              <div className="bg-white shadow-xl border rounded-xl p-3 min-w-48">
                <p
                  onClick={() => navigate("/my-profile")}
                  className="p-2 hover:bg-gray-100 rounded cursor-pointer"
                >
                  My Profile
                </p>
                <p
                  onClick={() => navigate("/my-appointments")}
                  className="p-2 hover:bg-gray-100 rounded cursor-pointer"
                >
                  My Appointments
                </p>
                <p
                  onClick={() => setToken(false)}
                  className="p-2 hover:bg-red-100 text-red-500 rounded cursor-pointer"
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="hidden md:block bg-[#5F6FFF] text-white px-8 py-3 rounded-full hover:bg-[#4b5cf0]"
          >
            Create Account
          </button>
        )}

        {/* Mobile Icon */}
        <img
          onClick={() => setShowMenu(true)}
          src={assets.menu_icon}
          className="w-6 md:hidden cursor-pointer"
          alt="menu"
        />
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed inset-0 z-50 bg-white transition-transform duration-500 md:hidden ${
          showMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <img src={assets.logo} className="w-36" alt="logo" />
          <img
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            className="w-7 cursor-pointer"
            alt="close"
          />
        </div>

        {/* Center Menu */}
        <div className="flex flex-col items-center justify-center h-[80vh]">
          <ul className="flex flex-col items-center gap-8 text-2xl font-semibold text-gray-700">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setShowMenu(false)}
                className="hover:text-[#5F6FFF] transition-all"
              >
                {item.name}
              </NavLink>
            ))}
          </ul>

          {!token && (
            <button
              onClick={() => {
                navigate("/login");
                setShowMenu(false);
              }}
              className="mt-10 bg-[#5F6FFF] text-white px-10 py-4 rounded-full text-lg shadow-lg hover:bg-[#4b5cf0]"
            >
              Create Account
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;