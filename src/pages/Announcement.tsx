import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Announcement() {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "کاربر علی رضایی اشتراک استارتاپی خرید",
      date: "1404/07/22",
      time: "12:00",
      read: false,
      message:
        "این یک متن طولانی برای اعلان شماره ۱ است که باید فقط بیست کلمه اولش نمایش داده شود و بقیه متن در مودال قابل مشاهده باشد.",
    },
    {
      id: 2,
      title: "کاربر رضا احمدی تیکت ثبت کرد",
      date: "1404/07/21",
      time: "15:30",
      read: false,
      message:
        "این متن طولانی برای اعلان شماره ۲ است تا نمونه‌ای از متن‌های طولانی نمایش داده شود و با مودال کامل شود.",
    },
    {
      id: 3,
      title: "کاربر مریم زارعی تیکت درخواست فعال سازی ثبت کرد",
      date: "1404/07/20",
      time: "09:45",
      read: false,
      message:
        "متن کامل اعلان شماره ۳ اینجا قرار می‌گیرد. فقط بیست کلمه اول نمایش داده می‌شود و با دکمه مشاهده همه کامل می‌شود.",
    },
    {
      id: 4,
      title: "کاربر نرگس کریمی اشتراک استارتاپی خرید",
      date: "1404/07/19",
      time: "18:20",
      read: false,
      message:
        "متن کامل اعلان شماره ۴ اینجا قرار دارد. برای مشاهده کل متن باید دکمه مشاهده همه زده شود.",
    },
  ]);

  const [modalData, setModalData] = useState<null | (typeof announcements)[0]>(
    null
  );

  const handleRead = (id: number) => {
    setAnnouncements((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  const handleDelete = (id: number) => {
    setAnnouncements((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReadAll = () => {
    setAnnouncements((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const openModal = (announcement: (typeof announcements)[0]) => {
    setModalData(announcement);
  };

  const closeModal = () => {
    setModalData(null);
  };

  const getPreviewText = (text: string) => {
    const words = text.split(" ");
    return words.slice(0, 10).join(" ") + (words.length > 10 ? "..." : "");
  };

  return (
    <>
      <div className="flex flex-row-reverse min-h-screen dark:bg-gray-900">
        <Sidebar />
        <main
          className="flex-1 p-4 md:p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
          dir="rtl"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4 md:gap-0">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100">
              اعلان‌ها
            </h2>
          </div>

          <div className="flex flex-row gap-2 md:gap-3 mb-3">
            <button
              onClick={handleReadAll}
              className="px-3 py-1.5 md:px-4 md:py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs md:text-sm transition"
            >
              خواندن همه
            </button>
          </div>

          {announcements.length === 0 ? (
            <div className="text-center text-gray-600 dark:text-gray-400 mt-10 text-sm md:text-base">
              هیچ اعلانی وجود ندارد
            </div>
          ) : (
            announcements.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0 p-3 md:p-4 mb-3 
                bg-gradient-to-r from-indigo-50 to-purple-50 
                border border-indigo-100 rounded-xl shadow-sm 
                hover:shadow-lg transition duration-300
                dark:from-gray-700 dark:to-gray-800 dark:border-gray-700
                ${item.read ? "opacity-50" : "opacity-100"}`}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full md:w-auto gap-1 md:gap-4">
                  <div className="dark:text-gray-50 text-gray-950 text-sm md:text-base font-medium">
                    {item.title}
                  </div>
                  <div className="dark:text-gray-300 text-gray-800 text-xs md:text-sm">
                    {item.date}
                  </div>
                  <div className="dark:text-gray-300 text-gray-800 text-xs md:text-sm">
                    {item.time}
                  </div>
                  <div className="dark:text-gray-400 text-gray-700 text-xs md:text-sm mt-2 md:mt-0">
                    {getPreviewText(item.message)}
                  </div>
                </div>

                <div className="flex gap-2 mt-2 md:mt-0">
                  <button
                    onClick={() => openModal(item)}
                    className="px-2.5 py-1 md:px-3 md:py-1 bg-green-600 text-white text-xs md:text-sm rounded-lg hover:bg-green-600/50 transition cursor-pointer"
                  >
                    مشاهده کامل
                  </button>

                  <button
                    onClick={() => handleRead(item.id)}
                    disabled={item.read}
                    className={`px-2.5 py-1 md:px-3 md:py-1 text-xs md:text-sm rounded-lg transition cursor-pointer ${
                      item.read
                        ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-600/50 text-white"
                    }`}
                  >
                    {item.read ? "خوانده شد" : "خوانده شده"}
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-2.5 py-1 md:px-3 md:py-1 bg-red-600 text-white text-xs md:text-sm rounded-lg hover:bg-red-600/50 transition cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Modal */}
          {modalData && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-11/12 md:w-1/2 max-h-[80vh] overflow-y-auto">
                <h3 className="text-lg font-bold mb-3 dark:text-gray-50">
                  {modalData.title}
                </h3>
                <p className="mb-4 dark:text-gray-200">{modalData.message}</p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={closeModal}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    بستن
                  </button>
                  <button
                    onClick={() => {
                      handleDelete(modalData.id);
                      closeModal();
                    }}
                    className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    حذف اعلان
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
