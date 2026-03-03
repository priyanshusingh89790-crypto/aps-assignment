import ThemeToggle from "./ThemeToggle";
const Header = () => {
    return (
        <div className="flex justify-between flex-col items-start h-screen bg-white border-r border-gray-300/50 w-60">
            <div className="flex flex-col w-full gap-10">
            <h1 className="px-10 pt-10 flex items-center text-2xl font-bold text-teal-500 justify-between w-full">aps
            </h1>
            <ul className="flex flex-col px-10 gap-4">
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Dashboard</li>
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Projects</li>
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Scans</li>
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Scheduled</li>
            </ul>
            <div className="w-full border-t border-gray-300/50">
            <ul className="flex flex-col px-10 pt-10 gap-4">
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Notifications</li>
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Settings</li>
                <li className="hover:text-teal-500 cursor-pointer text-gray-500 font-semibold text-lg hover:bg-teal-500/20 rounded-4xl w-full px-4 py-2 ">Support</li>
            </ul>
            </div>
            </div>
            <div className="px-10 pb-10">
                <h1 className="text-gray-500 dark:text-gray-200 font-semibold text-sm">priyanshu.verma@example.com</h1>
                <p className=" dark:text-gray-200 font-semibold text-lg">Priyanshu Singh</p>
                </div>
        </div>
    );
};

export default Header;