import { useState } from "react";
import {
  FiUser,
  FiLogOut,
  FiChevronDown,
  FiMenu,
  FiSettings,
  FiHome,
  FiBell,
  FiUsers,
  FiChevronUp,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineSecurity, MdOutlineSupportAgent } from "react-icons/md";
import { RiRobot2Line } from "react-icons/ri";
import { FaRegChartBar, FaRegNewspaper } from "react-icons/fa";

export default function Topbar() {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  const [isArticlesOpen, setIsArticlesOpen] = useState(false);

  const toggleArticles = () => setIsArticlesOpen(!isArticlesOpen);

  const isActive = (path: string) => location.pathname === path;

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
        <Link to={"/"}>
          <span className="font-bold text-lg">پنل مدیریت</span>
        </Link>
      </div>

      <div className="relative hidden sm:block">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-lg transition"
        >
          <FiUser className="text-lg" />
          <span className="text-sm font-medium">ادمین</span>
          <FiChevronDown
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div
            className="absolute left-0 mt-2 w-56 rounded-lg shadow-lg overflow-hidden z-50
                       bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <Link to={"/admin-info"}>
              <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold">مدیر سیستم</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  admin@example.com
                </p>
              </div>
            </Link>

            <button className="cursor-pointer flex items-center w-full gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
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
          <span className="font-bold text-lg">پنل مدیریت</span>
          <button
            onClick={() => setMobileMenu(false)}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col p-4 gap-2">
          <div className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-md bg-gray-50 dark:bg-gray-800 mb-4">
            <Link to={"/admin-info"}>
              <div className="flex items-center gap-3">
                <div className="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center">
                  <FiUser className="text-lg" />
                </div>
                <div>
                  <p className="text-sm font-semibold">مدیر سیستم</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    admin@example.com
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/login"
              className="flex items-center gap-2 mt-3 text-sm text-red-600 hover:text-red-700 transition"
            >
              <FiLogOut /> خروج
            </Link>
          </div>

          <div className="flex flex-col gap-2 p-3 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-md">
            <Link
              to="/"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <FiHome />
              داشبورد
            </Link>

            <Link
              to="/users"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/users"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <FiUsers />
              کاربران
            </Link>

            <Link
              to="/robots"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/robots"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <RiRobot2Line />
              ربات‌ها
            </Link>

            <Link
              to="/stats"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/stats"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <FaRegChartBar />
              آمار
            </Link>

            <Link
              to="/announcement"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/announcement"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <FiBell />
              اعلان‌ها
            </Link>

            <Link
              to="/tickets"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/tickets"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <MdOutlineSupportAgent />
              تیکت‌ها
            </Link>

            <div>
              <button
                onClick={toggleArticles}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition ${
                  isArticlesOpen ? "bg-indigo-700 text-gray-50" : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FaRegNewspaper />
                  <span>مقالات</span>
                </div>
                {isArticlesOpen ? <FiChevronUp /> : <FiChevronDown />}
              </button>

              {isArticlesOpen && (
                <div className=" mt-2 rounded-lg overflow-hidden">
                  <Link
                    to="/blog/new-blog"
                    className={`block p-2 text-sm ${
                      isActive("/blog/new-blog")
                        ? "bg-indigo-700 text-gray-50"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  >
                    افزودن مقاله
                  </Link>
                  <Link
                    to="/blog/blogs-list"
                    className={`block p-2 text-sm ${
                      isActive("/blog/blogs-list")
                        ? "bg-indigo-700 text-gray-50"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  >
                    همه مقالات
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/sessions"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/sessions"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <MdOutlineSecurity />
              نشست ها
            </Link>

            <Link
              to="/setting"
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition ${
                location.pathname === "/setting"
                  ? "bg-indigo-700 shadow-md text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <FiSettings />
              تنظیمات
            </Link>
          </div>
        </nav>
        <div className="flex items-center justify-center mt-10">
          <span className=" text-gray-800 text-sm dark:text-gray-50">
            verson 1.0.0
          </span>
        </div>
      </div>
    </header>
  );
}
