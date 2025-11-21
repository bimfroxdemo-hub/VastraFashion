// BottomNavBar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { FaStore, FaThLarge, FaTicketAlt, FaUser } from "react-icons/fa";

const BottomNavBar = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md flex justify-around items-center py-2 z-50 lg:hidden">
      <NavLink
        to="/stores"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs sm:text-sm ${
            isActive ? "text-[#a02857]" : "text-gray-500"
          }`
        }
      >
        <FaStore size={20} />
        <span className="mt-1">Stores</span>
      </NavLink>

      <NavLink
        to="/categories"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs sm:text-sm ${
            isActive ? "text-[#a02857]" : "text-gray-500"
          }`
        }
      >
        <FaThLarge size={20} />
        <span className="mt-1">Categories</span>
      </NavLink>

      <NavLink
        to="/offers"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs sm:text-sm ${
            isActive ? "text-[#a02857]" : "text-gray-500"
          }`
        }
      >
        <FaTicketAlt size={20} />
        <span className="mt-1">Offers</span>
      </NavLink>

      <NavLink
        to="/account"
        className={({ isActive }) =>
          `flex flex-col items-center text-xs sm:text-sm ${
            isActive ? "text-[#a02857]" : "text-gray-500"
          }`
        }
      >
        <FaUser size={20} />
        <span className="mt-1">Account</span>
      </NavLink>
    </div>
  );
};

export default BottomNavBar;
