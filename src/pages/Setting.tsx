import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { FaPalette } from "react-icons/fa6";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaClipboardList } from "react-icons/fa";

export default function Setting() {
  const { theme, changeTheme } = useTheme();
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [codes, setCodes] = useState<{ code: string; percent: number }[]>([]);

  const handleAddCode = () => {
    if (!discountCode || !discountPercent) return;
    setCodes([
      ...codes,
      { code: discountCode, percent: parseInt(discountPercent) },
    ]);
    setDiscountCode("");
    setDiscountPercent("");
  };

  return (
    <div className="flex flex-row-reverse min-h-screen dark:bg-gray-900">
      <Sidebar />
      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-100">
          تنظیمات
        </h2>

        <section className="p-5 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl mb-10">
          <h3 className="flex text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            <FaPalette className="ml-2"/> تنظیمات ظاهری
          </h3>
          <button
            onClick={changeTheme}
            className="bg-indigo-600 hover:bg-indigo-700 py-2 px-5 rounded-lg text-white transition-all cursor-pointer"
          >
            تغییر تم به {theme === "dark" ? "لایت" : "دارک"}
          </button>
        </section>

{/* تنظیم کد تخفیف */}
        <section className="p-5 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl">
          <h3 className="flex text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
            <RiDiscountPercentFill size={24} className="ml-2" /> مدیریت کدهای تخفیف
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)}
              placeholder="کد تخفیف را وارد کنید"
              className="p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={discountPercent}
              onChange={(e) => {
              const value = e.target.value;
              if (Number(value) < 0 || Number(value)>100) return;
              setDiscountPercent(value);
              }}              
              placeholder="درصد تخفیف"
              className="p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
          </div>

          <button
            onClick={handleAddCode}
            className="bg-indigo-600 hover:bg-indigo-700 py-2 px-5 rounded-lg text-white transition-all cursor-pointer"
          >
            افزودن کد تخفیف
          </button>

{codes.length > 0 && (
  <div className="mt-6 border-t border-dashed dark:border-gray-700 pt-4">
    <h4 className="flex font-semibold mb-3 text-gray-700 dark:text-gray-200">
      <FaClipboardList size={22} className="ml-2"/> لیست کدهای ساخته‌شده:
    </h4>
    <ul className="space-y-2">
      {codes.map((item, index) => (
        <li
          key={index}
          className="flex justify-between items-center p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm border dark:border-gray-700"
        >
          <div className="flex flex-row sm:flex-row sm:items-center gap-2">
            <span className="font-medium dark:text-amber-50 ml-5">{item.code}</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
              %{item.percent}
            </span>
          </div>

          <button
            onClick={() => {
              if (window.confirm(`آیا از حذف کد "${item.code}" مطمئن هستید؟`)) {
                setCodes(codes.filter((_, i) => i !== index));
              }
            }}
            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition cursor-pointer" >
            حذف
            </button>
            </li>
            ))}
          </ul>
        </div>
        )}

        </section>
      </main>
    </div>
  );
}
