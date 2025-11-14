import { useState } from "react";
import { MdDashboard, MdChecklist, MdBarChart, MdMenu } from "react-icons/md";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div className={`flex ${open ? "w-64" : "w-20"} duration-300 bg-gray-900 text-white min-h-screen p-5`}>
      <div className="flex flex-col gap-6 w-full">

        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white text-3xl focus:outline-none"
        >
          <MdMenu />
        </button>

        {/* Menu Items */}
        <div className="flex flex-col gap-5 mt-8">

          <a href="#" className="flex items-center gap-4 hover:text-blue-400">
            <MdDashboard className="text-2xl" />
            {open && <span className="text-lg">Dashboard</span>}
          </a>

          <a href="#" className="flex items-center gap-4 hover:text-blue-400">
            <MdChecklist className="text-2xl" />
            {open && <span className="text-lg">Tasks</span>}
          </a>

          <a href="#" className="flex items-center gap-4 hover:text-blue-400">
            <MdBarChart className="text-2xl" />
            {open && <span className="text-lg">Analytics</span>}
          </a>
        </div>
      </div>
    </div>
  );
}
