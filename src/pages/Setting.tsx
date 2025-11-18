import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { useState, useEffect } from "react";
import { FaPalette } from "react-icons/fa6";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaClipboardList, FaClock } from "react-icons/fa";

interface DiscountCode {
  code: string;
  percent: number;
  expiration: Date;
  id: string;
}

export default function Setting() {
  const { theme, changeTheme } = useTheme();
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [days, setDays] = useState("0");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("0");
  const [codes, setCodes] = useState<DiscountCode[]>([]);

  // تایمر برای بررسی انقضای کدها
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCodes(prevCodes => 
        prevCodes.filter(code => code.expiration > now)
      );
    }, 60000); // هر دقیقه بررسی کن

    return () => clearInterval(interval);
  }, []);

  const handleAddCode = () => {
    if (!discountCode || !discountPercent) return;

    const totalMinutes = 
      (parseInt(days) || 0) * 24 * 60 + 
      (parseInt(hours) || 0) * 60 + 
      (parseInt(minutes) || 0);

    if (totalMinutes <= 0) {
      alert("لطفاً زمان معتبری وارد کنید");
      return;
    }

    const expiration = new Date();
    expiration.setMinutes(expiration.getMinutes() + totalMinutes);

    const newCode: DiscountCode = {
      code: discountCode,
      percent: parseInt(discountPercent),
      expiration,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
    };

    setCodes([...codes, newCode]);
    setDiscountCode("");
    setDiscountPercent("");
    setDays("0");
    setHours("0");
    setMinutes("0");
  };

  const calculateTimeLeft = (expiration: Date) => {
    const now = new Date();
    const diff = expiration.getTime() - now.getTime();
    
    if (diff <= 0) return { expired: true, days: 0, hours: 0, minutes: 0 };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return { expired: false, days, hours, minutes };
  };

  const formatTimeLeft = (expiration: Date) => {
    const timeLeft = calculateTimeLeft(expiration);
    if (timeLeft.expired) return "منقضی شده";
    
    const parts = [];
    if (timeLeft.days > 0) parts.push(`${timeLeft.days} روز`);
    if (timeLeft.hours > 0) parts.push(`${timeLeft.hours} ساعت`);
    if (timeLeft.minutes > 0) parts.push(`${timeLeft.minutes} دقیقه`);
    
    return parts.length > 0 ? parts.join(" و ") : "کمتر از یک دقیقه";
  };

  const isExpired = (expiration: Date) => {
    return new Date() > expiration;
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
            <FaPalette className="ml-2" /> تنظیمات ظاهری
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
            <RiDiscountPercentFill size={24} className="ml-2" /> مدیریت کدهای
            تخفیف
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
                if (Number(value) < 0 || Number(value) > 100) return;
                setDiscountPercent(value);
              }}
              placeholder="درصد تخفیف"
              className="p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
          </div>

          {/* تنظیمات تایمر */}
          <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <h4 className="flex items-center text-lg font-semibold mb-3 text-gray-800 dark:text-gray-100">
              <FaClock className="ml-2" /> تنظیم زمان انقضا
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                  روز
                </label>
                <input
                  type="number"
                  min="0"
                  max="365"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                  ساعت
                </label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                  دقیقه
                </label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>
            </div>
            
            <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              زمان کل: {parseInt(days) || 0} روز, {parseInt(hours) || 0} ساعت, {parseInt(minutes) || 0} دقیقه
            </div>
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
                <FaClipboardList size={22} className="ml-2" /> لیست کدهای
                ساخته‌شده:
              </h4>
              <ul className="space-y-2">
                {codes.map((item) => (
                  <li
                    key={item.id}
                    className={`p-3 rounded-lg border dark:border-gray-700 transition-all ${
                      isExpired(item.expiration) 
                        ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800" 
                        : "bg-white dark:bg-gray-800 shadow-sm"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className={`font-medium ml-5 ${
                          isExpired(item.expiration) 
                            ? "text-red-600 dark:text-red-400 line-through" 
                            : "dark:text-amber-50"
                        }`}>
                          {item.code}
                        </span>
                        <span className={`font-semibold ${
                          isExpired(item.expiration) 
                            ? "text-red-500 dark:text-red-400" 
                            : "text-indigo-600 dark:text-indigo-400"
                        }`}>
                          %{item.percent}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className={`text-sm font-medium ${
                          isExpired(item.expiration) 
                            ? "text-red-600 dark:text-red-400" 
                            : "text-green-600 dark:text-green-400"
                        }`}>
                          {formatTimeLeft(item.expiration)}
                        </span>
                        
                        <button
                          onClick={() => {
                            if (
                              window.confirm(
                                `آیا از حذف کد "${item.code}" مطمئن هستید؟`
                              )
                            ) {
                              setCodes(codes.filter(code => code.id !== item.id));
                            }
                          }}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition cursor-pointer"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                    
                    {!isExpired(item.expiration) && (
                      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        انقضا: {item.expiration.toLocaleString('fa-IR')}
                      </div>
                    )}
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