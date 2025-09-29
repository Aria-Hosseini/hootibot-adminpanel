import { useState } from "react";
import { FiUser, FiLogOut, FiChevronDown } from "react-icons/fi";

export default function Topbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      dir="rtl"
      className="h-16 bg-indigo-500 text-white flex items-center justify-between px-4 relative"
    >
      <div className="flex items-center gap-3">
        <span className="font-bold text-lg">پنل مدیریت ربات‌ها</span>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-lg transition"
        >
          <FiUser className="text-lg" />
          <span className="text-sm font-medium">مدیر</span>
          <FiChevronDown
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div
            className="absolute left-0 mt-2 w-56 rounded-lg shadow-lg overflow-hidden z-50
                       bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
              <p className="text-sm font-semibold">👤 مدیر سیستم</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                admin@example.com
              </p>
            </div>

            <button
              className="flex items-center w-full gap-2 px-4 py-2 text-sm text-red-600 
                         hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              onClick={() => alert("خروج زدی")}
            >
              <FiLogOut /> خروج
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
