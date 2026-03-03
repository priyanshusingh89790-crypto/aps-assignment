import { mockData } from "../data/Mockdata";
import { useState } from "react";

const Dashboard = () => {
  const { stats, scans } = mockData;
  const [search, setSearch] = useState("");

  return (
    <div className="w-full min-h-screen dark:bg-gray-900 bg-white p-8 space-y-10">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const isPositive = stat.change.startsWith("+");

          return (
            <div
              key={stat.title}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <h2 className="text-gray-500 dark:text-gray-400 font-medium text-sm">
                {stat.title}
              </h2>

              <div className="flex items-center gap-3 mt-3">
                <p className="text-3xl font-semibold dark:text-gray-100">
                  {stat.count}
                </p>

                <p
                  className={`text-sm font-medium ${
                    isPositive ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.change} {stat.trend}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-4">

        <input
          type="text"
          placeholder="Search scans by name or type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        />


          <button
            onClick={() => alert("Filter clicked")}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            Filter
          </button>

          <button
            onClick={() => alert("Column clicked")}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            Column
          </button>

          <button
            onClick={() => alert("New Scan started")}
            className="px-5 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition">
            New Scan
          </button>

        </div>
        <div >
            <h1 className="text-lg flex justify-between font-semibold text-gray-500 dark:text-gray-100">
                <div><p>Scan Name</p>
                <span></span>
                </div>
                <div><p>Type</p></div>
                <div><p>Status</p></div>
                <div><p>Progress</p></div>
                <div><p>Vulnerabilities</p></div>
                <div><p>Last Scan</p></div>
            </h1>
        </div>
      

    </div>
  );
};

export default Dashboard;