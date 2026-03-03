import { mockData } from "../data/Mockdata";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const { stats, scans } = mockData;
  const [search, setSearch] = useState("");

  return (
    <div className="w-full min-h-screen dark:bg-gray-900 bg-white p-8 space-y-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const isPositive = stat.change.startsWith("+");

          return (
            <div key={stat.title} className="bg-white dark:bg-gray-800 p-6">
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
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Filter
        </button>

        <button
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Column
        </button>

        <button
          onClick={() => navigate("/scans/:id")}
          className="px-5 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition"
        >
          New Scan
        </button>
      </div>
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl">
        <div className="grid grid-cols-6 px-6 py-4 text-sm font-semibold text-gray-500 dark:text-gray-400  border-b border-gray-200 dark:border-gray-700">
          <p>Scan Name</p>
          <p>Type</p>
          <p>Status</p>
          <p>Progress</p>
          <p>Vulnerabilities</p>
          <p>Last Scan</p>
        </div>
        {scans.map((scan) => {
           let statusColor = "";

  if (scan.status === "Completed") {
    statusColor = "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400";} else if (scan.status === "Scheduled") {
    statusColor = "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300";} else if (scan.status === "Failed") {
    statusColor = "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";}
  return(
          <div key={scan.id} onClick={() => navigate(`/scans/${scan.id}`)} className="grid grid-cols-6 px-6 py-4 text-sm items-center hover:bg-gray-50 dark:hover:bg-gray-700/40 transition">
            <p className="font-medium dark:text-gray-100">{scan.name}</p>
            <p className="dark:text-gray-400">{scan.type}</p>
            <p className={`text-sm px-2 py-1 rounded-lg w-fit ${statusColor}`}>{scan.status}</p>
            <div className="flex gap-2 pr-16">
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                     <div className="bg-blue-600 h-2.5 rounded-full" style={{width: `${scan.progress}%`}}></div>
               </div>{scan.progress}%</div>
            <p className="flex gap-2"> <span className="text-white bg-red-500 px-2 py-1 rounded-sm">{scan.vulnerabilities.critical}</span> <span className="text-white bg-orange-500 px-2 py-1 rounded-sm">{scan.vulnerabilities.high}</span> 
            <span className="text-white bg-yellow-500 px-2 py-1 rounded-sm">{scan.vulnerabilities.medium}</span> <span className="text-white bg-green-500 px-2 py-1 rounded-sm">{scan.vulnerabilities.low}</span>
            </p>
            <p className="text-gray-500 dark:text-gray-400">{scan.lastScan}</p>
          </div>
  )
})}
      </div>
    </div>
  );
};

export default Dashboard;
