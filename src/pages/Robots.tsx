import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FiUser, FiSmartphone, FiTrash2 } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { FaCrown, FaPowerOff } from "react-icons/fa";
import { MdFactCheck } from "react-icons/md";

export default function Robots() {
  type Robot = {
    id: number;
    name: string;
    customer: string;
    subscribtion: string;
    platforms: string[];
    remainingDays: number;
    active: boolean;
  };

  const [robots, setRobots] = useState<Robot[]>([
    {
      id: 1,
      name: "HootiBot",
      customer: "Aria",
      subscribtion: "gold",
      platforms: ["Telegram", "WhatsApp"],
      remainingDays: 25,
      active: true,
    },
    {
      id: 2,
      name: "ShopHelper",
      customer: "Nima",
      subscribtion: "silver",
      platforms: ["Instagram", "Messenger"],
      remainingDays: 12,
      active: false,
    },
    {
      id: 3,
      name: "SaleMaster",
      customer: "Sara",
      subscribtion: "bronze",
      platforms: ["Telegram"],
      remainingDays: 8,
      active: true,
    },
    {
      id: 4,
      name: "SupportAI",
      customer: "Mona",
      subscribtion: "platinum",
      platforms: ["WhatsApp", "Telegram", "Instagram"],
      remainingDays: 30,
      active: true,
    },
    {
      id: 5,
      name: "OrderBot",
      customer: "Amir",
      subscribtion: "gold",
      platforms: ["Telegram", "Website"],
      remainingDays: 15,
      active: false,
    },
  ]);

  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedBot, setSelectedBot] = useState<Robot | null>(null);
  const [robotStates, setRobotStates] = useState<Record<number, boolean>>(
    robots.reduce(
      (acc, r) => ({ ...acc, [r.id]: r.active }),
      {} as Record<number, boolean>
    )
  );

  const filteredRobots = robots
    .filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "newest") return b.id - a.id;
      if (sortOrder === "oldest") return a.id - b.id;
      return 0;
    });

  const handleToggleBotStatus = (id: number) => {
    setRobotStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDeleteBot = (id: number) => {
    const confirmDelete = window.confirm("آیا از حذف این ربات مطمئن هستید؟");
    if (confirmDelete) {
      setRobots((prev) => prev.filter((bot) => bot.id !== id));
      if (selectedBot?.id === id) setSelectedBot(null);
    }
  };

  return (
    <>
      <div className="flex flex-col-reverse md:flex-row-reverse dark:bg-gray-900">
        <Sidebar />
        <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            ربات‌ها
          </h2>

          <div className="bg-white rounded-2xl shadow-md p-4 w-full dark:bg-gray-800 dark:border dark:border-gray-700">
            <div className="flex flex-col mb-5 md:flex-row items-start md:items-center justify-between gap-4 md:gap-0">
              <input
                type="text"
                placeholder="جستجو"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="p-3 w-full md:w-auto bg-[#ffffff] shadow-2xl rounded-xl border border-[#615FFF]
                focus:outline-none focus:ring-2 focus:ring-[#615FFF]
                dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
              />

              <select
                id="sort"
                name="sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="p-3 px-4 w-full md:w-60 bg-white border border-[#615FFF]
                  rounded-xl shadow-xl text-gray-500 font-sm
                  focus:outline-none focus:ring-2 focus:ring-[#615FFF]
                  dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
              >
                <option value="">مرتب‌سازی</option>
                <option value="newest">جدیدترین</option>
                <option value="oldest">قدیمی‌ترین</option>
              </select>
            </div>

            <div className="py-1 flex flex-row space-x-1 pb-2">
              <MdFactCheck size={22} className="text-gray-700 dark:text-amber-50" />
              <span className="text-gray-800 dark:text-amber-50">تعداد ربات ها: </span>
              <span className="text-gray-800 dark:text-amber-50">{robots.length}</span>
            </div>
            
            {filteredRobots.map((item) => (
              <div
                key={item.id}
                className="flex flex-row md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 p-4 mb-3 
                  bg-gradient-to-r from-indigo-50 to-purple-50 
                  border border-indigo-100 rounded-xl shadow-sm 
                  hover:shadow-lg transition duration-300
                  dark:from-gray-700 dark:to-gray-800 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#615FFF] text-white font-bold shrink-0">
                    <RiRobot2Line size={22} />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      <RiRobot2Line className="inline ml-1 text-indigo-500" />{" "}
                      نام ربات: {item.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <FiUser className="inline ml-1 text-indigo-500" /> مشتری:{" "}
                      {item.customer}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <FaCrown className="inline ml-1 text-yellow-500" /> اشتراک:{" "}
                      {item.subscribtion}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      <FiSmartphone className="inline ml-1 text-green-500" />{" "}
                      پلتفرم‌ها: {item.platforms.join(", ")}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 self-start md:self-auto">
                  <button
                    onClick={() => setSelectedBot(item)}
                    className="px-3 py-1 bg-[#615FFF] text-white text-sm rounded-lg hover:bg-indigo-600 transition cursor-pointer"
                  >
                    جزئیات
                  </button>
                  <button
                    onClick={() => handleDeleteBot(item.id)}
                    className="px-3 py-1 bg-red-600 text-white text-sm cursor-pointer rounded-lg hover:bg-red-700 transition flex items-center gap-1"
                  >
                     حذف
                  </button>
                </div>
              </div>
            ))}

            {filteredRobots.length === 0 && (
              <p className="text-center text-gray-500 mt-4 dark:text-gray-400">
                هیچ رباتی پیدا نشد
              </p>
            )}
          </div>
        </main>
      </div>

      {/* ✅ مودال جزئیات */}
      {selectedBot && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div
            dir="rtl"
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl w-11/12 md:w-1/2 lg:w-1/3"
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100 text-center">
              اطلاعات ربات <RiRobot2Line className="inline text-indigo-500" />
            </h3>

            <div className="space-y-2 text-gray-700 dark:text-gray-200">
              <p>
                <strong>نام ربات:</strong> {selectedBot.name}
              </p>
              <p>
                <strong>مالک:</strong> {selectedBot.customer}
              </p>
              <p>
                <strong>اشتراک:</strong> {selectedBot.subscribtion}
              </p>
              <p>
                <strong>پلتفرم‌ها:</strong>{" "}
                {selectedBot.platforms.join(", ")}
              </p>
              <p>
                <strong>زمان باقی‌مانده:</strong>{" "}
                {selectedBot.remainingDays} روز
              </p>
              <p>
                <strong>وضعیت:</strong>{" "}
                {robotStates[selectedBot.id] ?  "فعال" : "غیرفعال"}
              </p>

              <div className="flex flex-row items-center justify-between">

              <button
                onClick={() => handleToggleBotStatus(selectedBot.id)}
                className={`mt-3 w-50 py-2 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                  robotStates[selectedBot.id]
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                 <FaPowerOff />
                {robotStates[selectedBot.id]
                  ? "غیرفعال کردن ربات"
                  : "فعال کردن ربات"}
                 
              </button>

              <button
                onClick={() => handleDeleteBot(selectedBot.id)}
                className="mt-3 w-50 py-2 bg-red-100 border-1 border-red-600 text-red-600 rounded-md hover:bg-red-700 hover:text-amber-50 cursor-pointer flex items-center justify-center gap-2 transition"
              >
                <FiTrash2 /> حذف ربات
              </button>

              </div>
              
            </div>

            <div className="flex justify-center mt-5">
              <button
                onClick={() => setSelectedBot(null)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
