import { RiRobot2Line } from "react-icons/ri";
import Linechart from "../components/charts/Linechart";
import Sidebar from "../components/Sidebar";
import { FaUsers, FaChartLine, FaMoneyBillWave } from "react-icons/fa";

export default function Stats() {
  // داده‌های نمایشی
  const statsData = [
    {
      id: 1,
      title: "کاربران آنلاین",
      value: "۱۲۳ نفر",
      icon: <FaUsers className="text-indigo-500 text-3xl" />,
      bg: "from-indigo-50 to-purple-50 dark:from-gray-700 dark:to-gray-800",
    },
    {
      id: 2,
      title: "بازدید کل سایت",
      value: "۵,۴۳۲ بازدید",
      icon: <FaChartLine className="text-green-500 text-3xl" />,
      bg: "from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800",
    },
    {
      id: 3,
      title: "درآمد این ماه",
      value: "۲,۴۵۰,۰۰۰ تومان",
      icon: <FaMoneyBillWave className="text-yellow-500 text-3xl" />,
      bg: "from-yellow-50 to-amber-50 dark:from-gray-700 dark:to-gray-800",
    },
    {
      id: 4,
      title: "ربات‌های فعال",
      value: "۱۸ عدد",
      icon: <RiRobot2Line className="text-pink-500 text-3xl" />,
      bg: "from-pink-50 to-rose-50 dark:from-gray-700 dark:to-gray-800",
    },
  ];

  return (
    <>
      <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900">
        <Sidebar />
        <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            آمار
          </h2>

          {/* ✅ باکس‌های آماری بالای نمودارها */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col items-center justify-center gap-2 p-5 rounded-2xl shadow-md bg-gradient-to-r ${item.bg} 
                border border-indigo-100 dark:border-gray-700 transition duration-300 hover:shadow-lg`}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-inner">
                  {item.icon}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                  {item.title}
                </p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* ✅ نمودارها */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
              <Linechart />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
