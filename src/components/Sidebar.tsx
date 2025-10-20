import { useState, type JSX } from "react";
import { FiMenu, FiHome, FiUsers, FiSettings, FiBell, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { Link, useLocation } from "react-router-dom";
import { FaRegChartBar } from "react-icons/fa";
import { MdOutlineSupportAgent } from "react-icons/md";
import { MdOutlineSecurity } from "react-icons/md";
import { FaRegNewspaper } from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [isArticlesOpen, setIsArticlesOpen] = useState(false);
  const location = useLocation();

  type MenuItem = {
    icon: JSX.Element;
    label: string;
    path: string;
    children?: { label: string; path: string }[];
  };

  const menuItems: MenuItem[] = [
    { icon: <FiHome />, label: "داشبورد", path: "/" },
    { icon: <FiUsers />, label: "کاربران", path: "/users" },
    { icon: <RiRobot2Line />, label: "ربات‌ها", path: "/robots" },
    { icon: <FaRegChartBar />, label: "آمار", path: "/stats" },
    { icon: <MdOutlineSupportAgent />, label: "تیکت ها", path: "/tickets" },
    { 
      icon: <FaRegNewspaper />, 
      label: "مقالات", 
      path: "/articles",
      children: [
        { label: "افزودن مقاله", path: "/blog/new-blog" },
        { label: "همه مقالات", path: "/blog/blogs-list" }
      ]
    },
    { icon: <MdOutlineSecurity />, label: "نشست", path: "/sessions" },
    { icon: <FiBell />, label: "اعلان‌ها", path: "/announcement" },
    { icon: <FiSettings />, label: "تنظیمات", path: "/setting" }
  ];

  const toggleArticles = () => {
    setIsArticlesOpen(!isArticlesOpen);
  };

  const isActiveParent = (item: MenuItem) => {
    return location.pathname.startsWith(item.path) && item.children && item.children.length > 0;
  };

  const isActiveChild = (childPath: string) => {
    return location.pathname === childPath;
  };

  return (
    <div
      dir="rtl"
      className={`hidden md:flex flex-col  bg-gradient-to-b from-indigo-500 to-indigo-600 transition-all duration-300 shadow-2xl m-5 ${
        isOpen ? "w-min p-6" : "w-16 p-2"
      } rounded-xl`}
      style={{
        boxShadow: "inset 0 4px 8px rgba(0, 0, 0, 0.2)",
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white mb-6 self-start p-2 hover:bg-blue-400 rounded-md transition font-vazir"
      >
        <FiMenu size={26} />
      </button>

      <ul
        className={`flex flex-col space-y-4 ${!isOpen ? "items-center" : ""}`}
      >
        {menuItems.map((item, idx) => {
          const isActive = location.pathname === item.path;
          const hasChildren = item.children && item.children.length > 0;
          const isParentActive = isActiveParent(item);

          return (
            <li key={idx}>
              {hasChildren ? (
                <div>
                  <button
                    onClick={toggleArticles}
                    className={`flex items-center justify-between w-full p-2 rounded-md transition font-vazir text-white ${
                      !isOpen ? "w-min" : ""
                    } ${
                      isParentActive ? "bg-indigo-700 shadow-md" : "hover:bg-blue-400"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.icon}</span>
                      {isOpen && (
                        <span className="text-sm font-medium">{item.label}</span>
                      )}
                    </div>
                    {isOpen && (
                      <span className="text-sm">
                        {isArticlesOpen ? <FiChevronUp /> : <FiChevronDown />}
                      </span>
                    )}
                  </button>
                  
                  {isOpen && isArticlesOpen && item.children && (
                    <div className="mt-2  bg-indigo-400 rounded-md overflow-hidden">
                      {item.children.map((child, childIdx) => (
                        <Link
                          key={childIdx}
                          to={child.path}
                          className={`flex items-center p-2 text-sm transition font-vazir ${
                            isActiveChild(child.path)
                              ? "bg-indigo-600 text-white"
                              : "text-indigo-100 hover:bg-indigo-500"
                          }`}
                        >
                          <span className="text-xs font-medium">{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 w-full p-2 rounded-md transition font-vazir text-white ${
                    !isOpen ? "w-min" : ""
                  } ${
                    isActive ? "bg-indigo-700 shadow-md" : "hover:bg-blue-400"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {isOpen && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-center mt-10">
        <span className="text-sm text-amber-50">{isOpen ? "vesion 1.0.0": "v.1"}</span>
      </div>
    </div>
  );
}