import { useState, type JSX } from "react";
import { FiMenu, FiHome, FiUsers, FiSettings, FiBell } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { Link, useLocation } from "react-router-dom";
import { PiCashRegister } from "react-icons/pi";
import { FaRegChartBar } from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  type MenuItem = {
    icon: JSX.Element;
    label: string;
    path: string;
  };

  const menuItems: MenuItem[] = [
    { icon: <FiHome />, label: "داشبورد", path: "/" },
    { icon: <FiUsers />, label: "مشتریان", path: "/customers" },
    { icon: <RiRobot2Line />, label: "ربات‌ها", path: "/robots" },
    { icon: <PiCashRegister />, label: "حسابداری", path: "/accounting" },
    { icon: <FaRegChartBar />, label: "آمار", path: "/stats" },
    { icon: <FiSettings />, label: "تنظیمات", path: "/setting" },
    { icon: <FiBell />, label: "اعلان‌ها", path: "/announcement" },
  ];

  return (
      <div
        dir="rtl"
        className={`flex flex-col bg-gradient-to-b from-indigo-500 to-indigo-600 transition-all duration-300 shadow-2xl m-5 ${
        isOpen ? "w-52 p-6" : "w-16 p-2"
        } rounded-xl`}
        style={{
        boxShadow: "inset 0 4px 8px rgba(0, 0, 0, 0.2)",
        }}
      >

 
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="mb-6 self-start p-2 hover:bg-blue-400 rounded-md transition font-vazir"
      >
        <FiMenu size={26} />
      </button>

      <ul className="flex flex-col space-y-4">
        {menuItems.map((item, idx) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={idx}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 w-full p-2 rounded-md transition font-vazir text-neutral-800
                  ${
                    isActive
                      ? "bg-indigo-700 text-white shadow-md"
                      : "hover:bg-blue-400"
                  }`}
              >
                <span className="text-xl">{item.icon}</span>
                {isOpen && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
