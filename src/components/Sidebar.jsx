import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const navLinkClass = ({ isActive }) =>
    `p-3 rounded-lg flex items-center gap-3 transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md font-semibold"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <div className="flex flex-col md:flex-row min-h-screen md:h-screen md:overflow-hidden">
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-gray-900 text-white p-4 flex items-center justify-between sticky top-0 z-40 border-b border-gray-800">
        <h1 className="text-xl font-bold tracking-tight">Expense Tracker</h1>
        <button
          onClick={toggleSidebar}
          className="p-2 text-2xl text-gray-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Backdrop for Mobile Sidebar */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-45"
        />
      )}

      {/* Sidebar Drawer */}
      <div
        className={`fixed inset-y-0 left-0 bg-gray-900 text-white p-5 flex flex-col gap-6 w-64 z-50 transition-transform duration-300 transform md:relative md:translate-x-0 md:flex md:w-[20%] md:z-10 h-screen ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Expense Tracker</h1>
          <button
            onClick={toggleSidebar}
            className="md:hidden p-1 text-2xl hover:bg-gray-800 rounded cursor-pointer"
          >
            <HiX />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          <NavLink
            to=""
            end
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/sidebar/add"
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            Expense List
          </NavLink>

          <NavLink
            to="/sidebar/expenses"
            onClick={() => setIsOpen(false)}
            className={navLinkClass}
          >
            Income List
          </NavLink>
        </nav>
      </div>

      {/* Page Content Area */}
      <div className="flex-1 bg-gray-100 min-h-screen md:h-screen md:overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar;
