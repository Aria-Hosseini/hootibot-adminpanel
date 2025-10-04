import { useState } from "react";
import {
  FiUser,
  FiLogOut,
  FiChevronDown,
  FiMenu,
  FiSettings,
  FiHome,
} from "react-icons/fi";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header
      dir="rtl"
      className="h-16 bg-indigo-500 text-white flex items-center justify-between px-4 relative"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenu(true)}
          className="sm:hidden flex items-center justify-center text-2xl"
        >
          <FiMenu />
        </button>

        <span className="font-bold text-lg">پنل مدیریت ربات‌ها</span>
      </div>

      <div className="relative hidden sm:block">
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

      {mobileMenu && (
        <div
          className="fixed inset-0 bg-[#2424248d] bg-opacity-40 z-40"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 shadow-lg z-50 transform transition-transform duration-300 ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <span className="font-bold text-lg">منوی کاربر</span>
          <button
            onClick={() => setMobileMenu(false)}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col p-4 gap-2">
          
          <button
            onClick={() => alert("خانه")}
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiHome /> خانه
          </button>

          <button
            onClick={() => alert("پروفایل")}
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiUser /> پروفایل
          </button>

          <button
            onClick={() => alert("تنظیمات")}
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiSettings /> تنظیمات
          </button>

          <button
            onClick={() => alert("خروج")}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiLogOut /> خروج
          </button>
        </nav>
      </div>
    </header>
  );
}
