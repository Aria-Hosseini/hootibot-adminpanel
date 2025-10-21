import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaCheck, FaEnvelope, FaEnvelopeOpen, FaTrash } from "react-icons/fa";

export default function Announcement() {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "خرید اشتراک استارتاپی توسط کاربر علی رضایی",
      message:
        "کاربر علی رضایی اشتراک استارتاپی را با موفقیت خریداری کرد. این اشتراک شامل امکانات جدیدی برای دسترسی سریع‌تر به خدمات و پشتیبانی ویژه است.",
      date: "1404/07/22",
      time: "12:00",
      read: false,
    },
    {
      id: 2,
      title: "به‌روزرسانی سیستم اعلانات",
      message:
        "امکان جدید برای مشاهده سریع پیام‌ها اضافه شد. اکنون کاربران می‌توانند اعلان‌ها را از طریق منوی بالای داشبورد مشاهده کنند و بدون نیاز به رفرش صفحه وضعیت خوانده‌شده را تغییر دهند.",
      date: "1404/07/23",
      time: "09:30",
      read: false,
    },
    {
      id: 3,
      title: "افزایش اعتبار حساب",
      message:
        "کاربر مهسا احمدی مبلغ ۵۰ هزار تومان به اعتبار خود افزود. با این اعتبار جدید، او می‌تواند از تمامی امکانات پرمیوم بهره‌مند شود و سفارش‌های خود را سریع‌تر انجام دهد.",
      date: "1404/07/25",
      time: "16:45",
      read: false,
    },
  ]);

  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);

  const toggleRead = (id: number) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: !a.read } : a))
    );
  };

  const deleteAnnouncement = (id: number) => {
    const confirmDelete = window.confirm("آیا از حذف این اعلان مطمئن هستید؟");
    if (confirmDelete) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    }
  };

  const markAllAsRead = () => {
    setAnnouncements((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const openModal = (announcement: any) => {
    setSelectedAnnouncement(announcement);
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === announcement.id ? { ...a, read: true } : a))
    );
  };

  const closeModal = () => {
    setSelectedAnnouncement(null);
  };

  const truncateText = (text: string, wordLimit: number) => {
    const words = text.split(" ");
    if (words.length <= wordLimit) return text;
    return words.slice(0, wordLimit).join(" ") + " ...";
  };

  return (
    <div className="flex flex-row-reverse min-h-screen dark:bg-gray-900">
      <Sidebar />
      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-100">
          اعلانات
        </h2>
        <div className="mt-3 mr-8">
            <button
              onClick={markAllAsRead}
              className="bg-indigo-700 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg cursor-pointer text-sm md:text-base shadow-md transition-all duration-300"
            >
              خواندن همه
            </button>
          </div>
        <div className="flex flex-col gap-4 px-4 md:px-8 mt-5">
          {announcements.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between border rounded-xl p-3 md:p-4 cursor-pointer shadow-md ${
                item.read
                  ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-700 opacity-60"
                  : "bg-purple-50 dark:bg-zinc-700 border-indigo-500"
              }  hover:shadow-lg`}
            >
              <div className="flex items-center gap-3 flex-1">
                {item.read ? (
                  <FaEnvelopeOpen className="text-indigo-500 text-lg md:text-xl" />
                ) : (
                  <FaEnvelope className="text-indigo-600 text-lg md:text-xl animate-pulse" />
                )}

                <div className="flex flex-col gap-1">
                  <h3
                    className={`font-bold text-sm md:text-base ${
                      item.read
                        ? "text-zinc-700 dark:text-zinc-200"
                        : "text-indigo-700 dark:text-indigo-400"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-300 leading-relaxed">
                    {item.message.split(" ").length >
                    (window.innerWidth < 768 ? 5 : 20) ? (
                      <>
                        {truncateText(
                          item.message,
                          window.innerWidth < 768 ? 5 : 20
                        )}
                        <button
                          onClick={() => openModal(item)}
                          className="text-indigo-600 dark:text-indigo-400 font-medium ml-2 underline cursor-pointer"
                        >
                          مشاهده کامل
                        </button>
                      </>
                    ) : (
                      item.message
                    )}
                  </p>

                  <div className="flex gap-2 text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    <span>{item.date}</span>
                    <span>•</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-2 ml-3 mr-2">
                <button
                  onClick={() => toggleRead(item.id)}
                  className={`flex items-center gap-1 px-3 py-2 md:px-3 md:py-2 rounded-lg cursor-pointer text-xs md:text-xs font-medium transition-all duration-300 ${
                    item.read
                      ? "bg-zinc-300 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                      : "bg-indigo-700 hover:bg-indigo-600 text-white"
                  }`}
                >
                  <FaCheck className="text-sm" />
                  <span>{item.read ? "خوانده شده" : "خوانده نشده"}</span>
                </button>

                <button
                  onClick={() => deleteAnnouncement(item.id)}
                  className="flex items-center gap-1 px-4 py-2 md:px-3 md:py-2 cursor-pointer rounded-lg bg-red-100 border border-red-500 hover:bg-red-500 hover:text-gray-50 text-red-500 text-xs font-medium transition-all duration-300"
                >
                  <FaTrash className="text-sm" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          ))}

          {announcements.length === 0 && (
            <div className="text-center text-zinc-500 dark:text-zinc-400 mt-10">
              اعلانی وجود ندارد
            </div>
          )}
        </div>

        {/* مودال */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-zinc-800 rounded-xl p-6 max-w-md w-11/12 text-right shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          >
            <h3 className="text-xl font-bold text-indigo-700 dark:text-indigo-400 mb-3">
              {selectedAnnouncement.title}
            </h3>
            <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
              {selectedAnnouncement.message}
            </p>
            <div className="flex justify-end mt-6">
              <button
                onClick={closeModal}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
}
