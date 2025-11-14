import React from "react";

export default function StatsCard({ title, value, icon, color }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-gray-500 text-sm">{title}</h3>
          <h2 className="text-3xl font-bold mt-1">{value}</h2>
        </div>

        <div className={`text-white p-3 rounded-xl text-xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
