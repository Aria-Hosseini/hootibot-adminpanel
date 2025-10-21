import { FaBell, FaMoneyBillWave, FaRobot, FaUsers } from "react-icons/fa";
import RegistrationChart from "../components/charts/RegistrationChart";
import Sidebar from "../components/Sidebar";
import { FiUser } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Dashboard() {
  type Topusers = {
    name: string;
    activityCount: number;
  };

  const topUsers: Topusers[] = [
    { name: "کاربر ۱", activityCount: 120 },
    { name: "کاربر ۲", activityCount: 110 },
    { name: "کاربر ۳", activityCount: 98 },
    { name: "کاربر ۴", activityCount: 87 },
    { name: "کاربر ۵", activityCount: 80 },
  ];

  return (
    <div className="flex flex-col md:flex md:flex-row-reverse  dark:bg-gray-900">
      <Sidebar />

      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 transition-colors"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          داشبورد مدیریت
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-all p-5 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
            <div className="flex items-center justify-center bg-purple-100 dark:bg-purple-900/40 w-14 h-14 rounded-2xl text-[#7c3aed] text-2xl shadow-inner">
              <FaUsers />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                مشتریان
              </span>
              <span className="text-2xl font-bold text-[#7c3aed]">1,245</span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-all p-5 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
            <div className="flex items-center justify-center bg-cyan-100 dark:bg-cyan-900/40 w-14 h-14 rounded-2xl text-[#06b6d4] text-2xl shadow-inner">
              <FaRobot />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                ربات‌های فعال
              </span>
              <span className="text-2xl font-bold text-[#06b6d4]">320</span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-all p-5 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
            <div className="flex items-center justify-center bg-green-100 dark:bg-green-900/40 w-14 h-14 rounded-2xl text-green-500 text-2xl shadow-inner">
              <FaMoneyBillWave />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                درآمد
              </span>
              <span className="text-2xl font-bold text-green-500">
                45,800,000 تومان
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl hover:shadow-xl transition-all p-5 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
            <div className="flex items-center justify-center bg-red-100 dark:bg-red-900/40 w-14 h-14 rounded-2xl text-red-500 text-2xl shadow-inner relative">
              <FaBell />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                اعلان‌ها
              </span>
              <span className="text-2xl font-bold text-red-500">12</span>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
            آخرین فعالیت‌ها
          </h2>
          <table className="w-full text-right text-gray-600 dark:text-gray-300">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="p-2">کاربر</th>
                <th className="p-2">فعالیت</th>
                <th className="p-2">تاریخ</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="p-2">علی</td>
                <td className="p-2">ورود به سیستم</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۴</td>
              </tr>
              <tr className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="p-2">نگار</td>
                <td className="p-2">ثبت ربات جدید</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۳</td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="p-2">رضا</td>
                <td className="p-2">ویرایش پروفایل</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۲</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="flex flex-col-reverse lg:flex-row-reverse gap-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 w-full max-w-7xl h-auto lg:h-[600px]">
            <div className="w-full lg:flex-1 h-[300px] lg:h-full flex items-center justify-center">
              <RegistrationChart />
            </div>

            <div className="w-full lg:w-80 h-auto lg:h-full flex flex-col">
              <h2 className="text-lg font-bold mb-4 font-vazir dark:text-gray-100">
                ۵ کاربر برتر
              </h2>
              <div className="flex-1 space-y-2">
                {topUsers.map((user, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between space-y-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 shadow hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full">
                        <FiUser size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-vazir text-gray-800 dark:text-gray-200 font-semibold">
                          {user.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-vazir">
                          فعالیت‌ها: {user.activityCount}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-indigo-500 font-vazir">
                      رتبه #{index + 1}
                    </span>
                  </div>
                ))}

                <div className="mt-5">
                  <Link
                    to="/users"
                    className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-vazir py-2 px-4 rounded-lg text-center transition"
                  >
                    مشاهده همه مشتریان
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
