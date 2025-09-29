import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Robots() {
  type Robot = {
    id: number;
    name: string;
    customer: string;
    subscribtion: string;
    platforms: string[];
  };

  const robots: Robot[] = [
    {
      id: 1,
      name: "HootiBot",
      customer: "Aria",
      subscribtion: "gold",
      platforms: ["Telegram", "WhatsApp"],
    },
    {
      id: 2,
      name: "ShopHelper",
      customer: "Nima",
      subscribtion: "silver",
      platforms: ["Instagram", "Messenger"],
    },
    {
      id: 3,
      name: "SaleMaster",
      customer: "Sara",
      subscribtion: "bronze",
      platforms: ["Telegram"],
    },
    {
      id: 4,
      name: "SupportAI",
      customer: "Mona",
      subscribtion: "platinum",
      platforms: ["WhatsApp", "Telegram", "Instagram"],
    },
    {
      id: 5,
      name: "OrderBot",
      customer: "Amir",
      subscribtion: "gold",
      platforms: ["Telegram", "Website"],
    },
  ];

  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const filteredRobots = robots
    .filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return b.id - a.id;
      } else if (sortOrder === "oldest") {
        return a.id - b.id;
      }
      return 0;
    });

  return (
    <>
      <div className="flex flex-row-reverse dark:bg-gray-900">
        <Sidebar />
        <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            ربات‌ها
          </h2>
          <div className="bg-white rounded-2xl shadow-md p-4 w-full dark:bg-gray-800 dark:border dark:border-gray-700">
            <div className="flex flex-row items-center justify-between">
              <input
                type="text"
                placeholder="جستجو"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="p-3 m-3 bg-[#ffffff] shadow-2xl rounded-xl border border-[#615FFF] 
                focus:outline-none focus:ring-2 focus:ring-[#615FFF] focus:border-[#615FFF] 
                transition-all duration-200 ease-in-out
                dark:bg-gray-700 dark:text-gray-100 dark:placeholder-gray-400 dark:border-gray-600"
              />

              <select
                id="sort"
                name="sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="p-3 px-4 m-3 w-60
                  bg-white
                  border border-[#615FFF]
                  rounded-2xl shadow-xl
                  text-gray-500 font-sm
                  focus:outline-none focus:ring-2 focus:ring-[#615FFF] focus:border-[#615FFF]
                  transition-all duration-200 ease-in-out
                  cursor-pointer
                  dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600 dark:focus:ring-[#615FFF]"
              >
                <option value="">مرتب‌سازی</option>
                <option value="newest">جدیدترین</option>
                <option value="oldest">قدیمی‌ترین</option>
              </select>
            </div>

            {filteredRobots.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 mb-3 
                  bg-gradient-to-r from-indigo-50 to-purple-50 
                  border border-indigo-100 rounded-xl shadow-sm 
                  hover:shadow-lg transition duration-300
                  dark:from-gray-700 dark:to-gray-800 dark:border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#615FFF] text-white font-bold">
                    {item.name[0]}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">
                      🤖 نام ربات: {item.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      👤 مشتری: {item.customer}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      👑 اشتراک: {item.subscribtion}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      📱 پلتفرم‌ها: {item.platforms.join(", ")}
                    </p>
                  </div>
                </div>

                <button className="px-3 py-1 bg-[#615FFF] text-white text-sm rounded-lg hover:bg-indigo-600 transition dark:hover:bg-indigo-500">
                  جزئیات
                </button>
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
    </>
  );
}
