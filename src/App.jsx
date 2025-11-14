import React from "react";
import Sidebar from "./components/sidebar/Sidebar";
import Navbar from "./components/navbar/Navbar";
import StatsGrid from "./components/cards/StatsGrid";
import SalesChart from "./components/chart/SalesChart";
import Tasks from "./components/tasks/Tasks";


function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-gray-50">
        <Navbar />

        <div className="p-10">
          <StatsGrid />
          <SalesChart />
          <Tasks />
        </div>
      </main>
    </div>
  );
}

export default App;
