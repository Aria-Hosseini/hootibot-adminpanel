import { useState, type JSX } from "react";
import { FiMenu, FiHome, FiUsers, FiSettings, FiBell } from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";
import { Link } from "react-router-dom";


export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

type MenuItem = {
  icon: JSX.Element;
  label: string;
  path: string;
};

const menuItems: MenuItem[] = [
  { icon: <FiHome />, label: "داشبورد", path: "/" },
  { icon: <FiUsers />, label: "مشتریان", path: "/customers" },
  { icon: <RiRobot2Line />, label: "ربات‌ها", path: "/robots" },
  { icon: <FiSettings />, label: "تنظیمات", path: "/setting" },
  { icon: <FiBell />, label: "اعلان‌ها", path: "/announcement" },
];

  return (
    <div
      dir="rtl"
      className={`flex flex-col bg-blue-300 transition-all duration-300 shadow-2xl h-screen ${
        isOpen ? "w-52 p-6" : "w-16 p-2"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="mb-6 self-start p-2 hover:bg-blue-400 rounded-md transition font-vazir"
      >
        <FiMenu size={26} />
      </button>

      <ul className="flex flex-col space-y-4">
        {
        menuItems.map((item, idx) => (
          <li key={idx}>
            <Link
              to={item.path}
              className="flex items-center gap-3 w-full hover:bg-blue-400 p-2 rounded-md transition font-vazir"
            >
              <span className="text-xl">{item.icon}</span>
              {isOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          </li>
        ))
        }
      </ul>
    </div>
  );
}
