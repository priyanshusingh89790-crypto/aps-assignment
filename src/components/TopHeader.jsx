import ThemeToggle from "./ThemeToggle";
    
    const TopHeader = () => {
     return (
     <div className="flex justify-between p-5 items-start bg-white dark:bg-gray-950">
    <p className="text-gray-500 dark:text-gray-400">
      Scan <b className="text-gray-500 font-normal dark:text-gray-400">/ Private Assets /</b> <b className="text-teal-500 font-normal">New Scan</b>
    </p>

    <div className="flex gap-3">
      <ThemeToggle />
      <button className="px-4 py-2 border rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800">
        Export Report
      </button>

      <button className="px-4 py-2 rounded-lg bg-red-500 text-white">
        Stop Scan
      </button>
    </div>
  </div>    
     );
    };
    export default TopHeader;