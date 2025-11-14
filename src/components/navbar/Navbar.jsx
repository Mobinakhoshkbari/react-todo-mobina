import { FiSearch, FiBell, FiSun, FiMoon } from "react-icons/fi";
import { useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow sticky top-0 z-10">

      {/* Title */}
      <h1 className="text-xl font-bold">Dashboard Mobina</h1>

      {/* Search */}
      <div className="flex items-center bg-gray-100 px-3 py-2 rounded-full w-60">
        <FiSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search…"
          className="bg-transparent outline-none text-sm ml-2 w-full"
        />
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-6">

        {/* Dark Mode */}
        <button onClick={() => setDark(!dark)}>
          {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>

        {/* Notification */}
        <FiBell size={22} />

        {/* Avatar */}
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  );
}
