import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-6 hidden md:block">
      <h2 className="text-2xl font-bold mb-6">Menu</h2>
      <ul className="flex flex-col gap-3">
        <li>
          <Link to="/" className="hover:text-gray-300 transition">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/tasks/new" className="hover:text-gray-300 transition">
            Add Task
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
