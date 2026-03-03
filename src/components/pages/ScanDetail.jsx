import { useParams } from "react-router-dom";
import { mockData } from "../data/Mockdata";

const ScanDetail = () => {
  const { id } = useParams();
  const { consoleLogs } = mockData;

  const scan = mockData.scans.find(
    (s) => s.id === Number(id)
  );

  if (!scan) {
    return <div className="p-8">Scan not found</div>;
  }

  return (
    <div className="p-8 space-y-8">

      <div className="flex items-center gap-10">

        <div className="bg-blue-950 flex flex-col items-center justify-center 
                        p-8 w-40 h-40 rounded-full">
          <p className="text-teal-400 text-3xl font-semibold">
            {scan.progress}%
          </p>
          <span className="text-gray-300 text-sm">
            {scan.status}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-8 w-full text-sm">

          <div>
            <p className="text-gray-500">Scan Type</p>
            <p className="font-semibold dark:text-white">{scan.type}</p>
          </div>

          <div>
            <p className="text-gray-500">Target</p>
            <p className="font-semibold dark:text-white">{scan.target}</p>
          </div>

          <div>
            <p className="text-gray-500">Started At</p>
            <p className="font-semibold dark:text-white">{scan.startedAt}</p>
          </div>

          <div>
            <p className="text-gray-500">Credentials</p>
            <p className="font-semibold dark:text-white">{scan.credentials}</p>
          </div>

          <div>
            <p className="text-gray-500">Files</p>
            <p className="font-semibold dark:text-white">{scan.files}</p>
          </div>

          <div>
            <p className="text-gray-500">Checklists</p>
            <p className="font-semibold dark:text-white">{scan.checklists}</p>
          </div>

        </div>
      </div>
      <div className="grid grid-cols-3">

  <div className="col-span-2 bg-white dark:bg-gray-800 rounded-l-lg border border-gray-200 dark:border-gray-700 h-80 overflow-y-auto">

    <h2 className="border-b border-gray-200 pb-2 px-6 pt-6 font-semibold dark:border-gray-700 text-gray-400 mb-4">
      Live Scan Console
    </h2>

    <div className="space-y-2 text-xs px-6 font-mono">
      {scan.consoleLogs.map((log, index) => (
        <p key={index} className="whitespace-pre-wrap">
          {log}
        </p>
      ))}
    </div>
  </div>

  <div className="bg-white dark:bg-gray-800 rounded-r-lg border border-gray-200 dark:border-gray-700">
  <p className=" border-b border-gray-200 pb-2 px-6 pt-6 font-semibold dark:border-gray-700 text-gray-400 mb-4 ">Finding Log</p>
  <div className="flex flex-col gap-4 p-4">
    <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-full w-full px-8 py-2 ">
    <h1 className="text-white font-semibold text-[10px] bg-red-500 rounded-lg w-fit px-4 py-2 ">height</h1>
    </div>
    <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-full w-full px-8 py-2 ">
    <h1 className="text-white font-semibold text-[10px] bg-yellow-500 rounded-lg w-fit px-4 py-2 ">medium</h1>
    </div>
    <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-full w-full px-8 py-2 ">
    <h1 className="text-white font-semibold text-[10px] bg-green-500 rounded-lg w-fit px-4 py-2 ">low</h1>
    </div>
  </div>
  </div>

</div>

    </div>
  );
};

export default ScanDetail;