import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const Sidebar = () => {
  return (
    <>
      <div className="flex">
        <div className="w-[20%] sticky inset-y-0 left-0 z-50 h-screen bg-gray-900 text-white p-5 flex flex-col gap-6">
          <h1 className="text-xl font-bold mb-6">Expense Tracker</h1>

          <Link
            to=""
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`
            }
          >
            Dashboard
          </Link>

          <Link
            to="/sidebar/add"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`
            }
          >
            Expense List
          </Link>

          <Link
            to="/sidebar/expenses"
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`
            }
          >
            Income List
          </Link>
        </div>
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Sidebar;
