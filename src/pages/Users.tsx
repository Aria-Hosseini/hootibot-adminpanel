import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { MdFactCheck } from "react-icons/md";

import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCrown,
  FaBuilding,
  FaRobot,
  FaCalendarAlt,
  FaClock,
  FaPowerOff,
  FaPlay,
  FaEdit,
  FaCheck,
  FaIdCard,
  FaUserTag,
} from "react-icons/fa";
import { FiSmartphone } from "react-icons/fi";

export default function Users() {
  type Customer = {
    id: number;
    name: string;
    lastName: string;
    username: string;
    phone: string;
    email: string;
    subscribtion: string;
    accountType: "حقیقی" | "حقوقی";
    company?: string;
    registrationNumber?: string;
    registrarName?: string;
  };

  type Bot = {
    id: number;
    name: string;
    platform: string[];
    purchaseDate: string;
    expiryDate: string;
    customerId: number;
    active: boolean;
  };

  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: "آریا", lastName: "حسینی", username: "aria_hosseini", phone: "09123456789", email: "aria@gmail.com", subscribtion: "طلایی", accountType: "حقیقی" },
    { id: 2, name: "نیما", lastName: "کریمی", username: "nima_karimi", phone: "09121111111", email: "nima@gmail.com", subscribtion: "نقره‌ای", accountType: "حقوقی", company: "شرکت تجارت آفتاب", registrationNumber: "123456789", registrarName: "نیما کریمی" },
    { id: 3, name: "سارا", lastName: "محمدی", username: "sara_mohammadi", phone: "09351234567", email: "sara.m@gmail.com", subscribtion: "برنزی", accountType: "حقیقی" },
    { id: 4, name: "رضا", lastName: "جعفری", username: "reza_jafari", phone: "09129876543", email: "reza.j@gmail.com", subscribtion: "طلایی", accountType: "حقوقی", company: "شرکت توسعه فردا", registrationNumber: "987654321", registrarName: "رضا جعفری" },
    { id: 5, name: "مریم", lastName: "کاظمی", username: "maryam_kazemi", phone: "09381234567", email: "maryam.k@gmail.com", subscribtion: "نقره‌ای", accountType: "حقیقی" },
    { id: 6, name: "علی", lastName: "رستمی", username: "ali_rostami", phone: "09125551234", email: "ali.r@gmail.com", subscribtion: "طلایی", accountType: "حقوقی", company: "شرکت فناوری هوشمند", registrationNumber: "456789123", registrarName: "علی رستمی" },
  ]);

  const [bots, setBots] = useState<Bot[]>([
    {
      id: 1,
      name: "ربات فروش اینستاگرام",
      platform: ["Instagram", "Telegram"],
      purchaseDate: "2025-09-01",
      expiryDate: "2025-12-01",
      customerId: 1,
      active: true,
    },
    {
      id: 2,
      name: "ربات پاسخ‌گوی تلگرام",
      platform: ["Telegram"],
      purchaseDate: "2025-08-10",
      expiryDate: "2025-11-10",
      customerId: 2,
      active: true,
    },
  ]);

  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // ویرایش فیلدها
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState("");

  const startEdit = (field: string, value: string) => {
    setEditingField(field);
    setTempValue(value);
  };

  const saveEdit = () => {
    if (!selectedCustomer) return;

    let updated = { ...selectedCustomer };
    
    if (editingField === "fullName") {
      // تقسیم مقدار وارد شده به نام و نام خانوادگی
      const names = tempValue.split(" ");
      updated.name = names[0] || "";
      updated.lastName = names.slice(1).join(" ") || "";
    } else {
      updated = { ...selectedCustomer, [editingField!]: tempValue };
    }

    setCustomers((prev) =>
      prev.map((c) => (c.id === selectedCustomer.id ? updated : c))
    );

    setSelectedCustomer(updated);
    setEditingField(null);
  };

  const filteredCustomers = customers
    .filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.username.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === "newest") return b.id - a.id;
      if (sortOrder === "oldest") return a.id - b.id;
      return 0;
    });

  const calculateRemainingDays = (expiryDate: string) => {
    const now = new Date();
    const exp = new Date(expiryDate);
    const diff = exp.getTime() - now.getTime();
    return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
  };

  const handleDeleteCustomer = (id: number) => {
    if (window.confirm("آیا از حذف این کاربر اطمینان دارید؟")) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      setBots((prev) => prev.filter((b) => b.customerId !== id));
      if (selectedCustomer?.id === id) setSelectedCustomer(null);
    }
  };

  const handleToggleBotStatus = (id: number) => {
    setBots((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, active: !b.active } : b
      )
    );
  };

  return (
    <div className="flex flex-col-reverse md:flex-row-reverse dark:bg-gray-900">
      <Sidebar />
      <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">کاربران</h2>

        <div className="mx-auto bg-white rounded-2xl shadow-md p-4 w-full dark:bg-gray-800 dark:border dark:border-gray-700">
          <div className="flex flex-col mb-5 md:flex-row items-start md:items-center justify-between gap-4">

            <input
              type="text"
              placeholder="جستجو بر اساس نام یا نام کاربری"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full md:w-auto p-3 bg-white shadow-2xl rounded-xl border border-indigo-500
                focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all
                dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full md:w-60 p-3 text-gray-500 rounded-xl border shadow-2xl border-indigo-500
              focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white
              dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
            >
              <option value="">مرتب‌سازی</option>
              <option value="newest">جدیدترین</option>
              <option value="oldest">قدیمی‌ترین</option>
            </select>
          </div>

          <div className="py-1 flex flex-row space-x-1 pb-2">
            <MdFactCheck size={22} className="text-gray-700 dark:text-amber-50" />
            <span className="text-gray-800 dark:text-amber-50">تعداد کاربران: </span>
            <span className="text-gray-800 dark:text-amber-50">{customers.length}</span>
          </div>

          {filteredCustomers.map((item) => (
            <div
              key={item.id}
              className="flex flex-row md:flex-row items-start md:items-center justify-between gap-4 p-4 mb-3 
              bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl shadow-sm
              hover:shadow-lg transition duration-300 dark:from-gray-700 dark:to-gray-800 dark:border-gray-700"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    <FaUser className="inline ml-1" /> {item.name} {item.lastName}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <FaUserTag className="inline ml-1 text-blue-500" /> نام کاربری: {item.username}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <FaCrown className="inline ml-1 text-yellow-500" /> اشتراک: {item.subscribtion}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 self-start md:self-auto">
                <button
                  onClick={() => setSelectedCustomer(item)}
                  className="px-3 py-1 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition cursor-pointer"
                >
                  جزئیات
                </button>
                <button
                  onClick={() => handleDeleteCustomer(item.id)}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition cursor-pointer"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}

          {filteredCustomers.length === 0 && (
            <p className="text-center text-gray-500 mt-4 dark:text-gray-400">هیچ کاربری پیدا نشد</p>
          )}
        </div>
      </main>

      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div dir="rtl" className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl w-11/12 max-w-lg relative">
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-3 left-3 text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100 text-center">
              اطلاعات کاربر <FaUser className="inline text-indigo-500" />
            </h3>

            <ul className="space-y-3 text-gray-700 dark:text-gray-200 mb-6 text-right">

              <li className="flex justify-between items-center">
                <div>
                  <FaUser className="inline ml-2 text-indigo-500" />
                  {editingField === "fullName" ? (
                    <input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2 w-40"
                      placeholder="نام و نام خانوادگی"
                    />
                  ) : (
                    <span>نام و نام خانوادگی: {selectedCustomer.name} {selectedCustomer.lastName}</span>
                  )}
                </div>

                {editingField === "fullName" ? (
                  <FaCheck
                    onClick={saveEdit}
                    className="text-green-500 cursor-pointer"
                  />
                ) : (
                  <FaEdit
                    onClick={() => startEdit("fullName", `${selectedCustomer.name} ${selectedCustomer.lastName}`)}
                    className="text-indigo-500 cursor-pointer"
                  />
                )}
              </li>

              <li className="flex justify-between items-center">
                <div>
                  <FaUserTag className="inline ml-2 text-indigo-500" />
                  {editingField === "username" ? (
                    <input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2 w-40"
                      placeholder="نام کاربری"
                    />
                  ) : (
                    <span>نام کاربری: {selectedCustomer.username}</span>
                  )}
                </div>

                {editingField === "username" ? (
                  <FaCheck
                    onClick={saveEdit}
                    className="text-green-500 cursor-pointer"
                  />
                ) : (
                  <FaEdit
                    onClick={() => startEdit("username", selectedCustomer.username)}
                    className="text-indigo-500 cursor-pointer"
                  />
                )}
              </li>

              <li className="flex justify-between items-center">
                <div>
                  <FaPhone className="inline ml-2 text-indigo-500" />
                  {editingField === "phone" ? (
                    <input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2"
                    />
                  ) : (
                    <span>شماره موبایل: {selectedCustomer.phone}</span>
                  )}
                </div>

                {editingField === "phone" ? (
                  <FaCheck
                    onClick={saveEdit}
                    className="text-green-500 cursor-pointer"
                  />
                ) : (
                  <FaEdit
                    onClick={() => startEdit("phone", selectedCustomer.phone)}
                    className="text-indigo-500 cursor-pointer"
                  />
                )}
              </li>

              <li className="flex justify-between items-center">
                <div>
                  <FaEnvelope className="inline ml-2 text-indigo-500" />
                  {editingField === "email" ? (
                    <input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2"
                    />
                  ) : (
                    <span>ایمیل: {selectedCustomer.email}</span>
                  )}
                </div>

                {editingField === "email" ? (
                  <FaCheck
                    onClick={saveEdit}
                    className="text-green-500 cursor-pointer"
                  />
                ) : (
                  <FaEdit
                    onClick={() => startEdit("email", selectedCustomer.email)}
                    className="text-indigo-500 cursor-pointer"
                  />
                )}
              </li>

              <li><FaCrown className="inline ml-2 text-indigo-500" /> نوع اشتراک: {selectedCustomer.subscribtion}</li>
              <li><FaBuilding className="inline ml-2 text-indigo-500" /> نوع حساب: {selectedCustomer.accountType}</li>

              {selectedCustomer.accountType === "حقوقی" && (
                <>
                  <li className="flex justify-between items-center">
                    <div>
                      <FaBuilding className="inline ml-2 text-indigo-500" />
                      {editingField === "company" ? (
                        <input
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2"
                          placeholder="نام شرکت"
                        />
                      ) : (
                        <span>نام شرکت: {selectedCustomer.company}</span>
                      )}
                    </div>

                    {editingField === "company" ? (
                      <FaCheck
                        onClick={saveEdit}
                        className="text-green-500 cursor-pointer"
                      />
                    ) : (
                      <FaEdit
                        onClick={() => startEdit("company", selectedCustomer.company || "")}
                        className="text-indigo-500 cursor-pointer"
                      />
                    )}
                  </li>

                  <li className="flex justify-between items-center">
                    <div>
                      <FaIdCard className="inline ml-2 text-indigo-500" />
                      {editingField === "registrationNumber" ? (
                        <input
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2"
                          placeholder="شماره ثبت شرکت"
                        />
                      ) : (
                        <span>شماره ثبت شرکت: {selectedCustomer.registrationNumber}</span>
                      )}
                    </div>

                    {editingField === "registrationNumber" ? (
                      <FaCheck
                        onClick={saveEdit}
                        className="text-green-500 cursor-pointer"
                      />
                    ) : (
                      <FaEdit
                        onClick={() => startEdit("registrationNumber", selectedCustomer.registrationNumber || "")}
                        className="text-indigo-500 cursor-pointer"
                      />
                    )}
                  </li>

                  <li className="flex justify-between items-center">
                    <div>
                      <FaUser className="inline ml-2 text-indigo-500" />
                      {editingField === "registrarName" ? (
                        <input
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="bg-gray-200 dark:bg-gray-700 p-1 rounded mx-2"
                          placeholder="نام فرد ثبت کننده"
                        />
                      ) : (
                        <span>نام فرد ثبت کننده: {selectedCustomer.registrarName}</span>
                      )}
                    </div>

                    {editingField === "registrarName" ? (
                      <FaCheck
                        onClick={saveEdit}
                        className="text-green-500 cursor-pointer"
                      />
                    ) : (
                      <FaEdit
                        onClick={() => startEdit("registrarName", selectedCustomer.registrarName || "")}
                        className="text-indigo-500 cursor-pointer"
                      />
                    )}
                  </li>
                </>
              )}
            </ul>

            <div className="flex justify-center mb-6">
              <button
                onClick={() => handleDeleteCustomer(selectedCustomer.id)}
                className="bg-amber-50 text-red-600 border px-4 py-1 text-sm rounded-md hover:bg-red-700 hover:text-amber-50 transition cursor-pointer"
              >
                حذف کاربر
              </button>
            </div>

            <div className="border-t border-gray-300 dark:border-gray-600 pt-2">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100  text-center">
                <FaRobot className="inline ml-2 text-indigo-500" /> ربات‌های فعال کاربر
              </h4>

              {bots.filter((b) => b.customerId === selectedCustomer.id).length > 0 ? (
                bots
                  .filter((b) => b.customerId === selectedCustomer.id)
                  .map((bot) => (
                    <div
                      key={bot.id}
                      className="p-4 mb-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl shadow-md border border-indigo-100 
                      dark:from-gray-700 dark:to-gray-800 dark:border-gray-700"
                    >
                      <p className="font-bold text-indigo-700 dark:text-indigo-300">{bot.name}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">
                        <FiSmartphone className="inline ml-2 text-indigo-500"/> پلتفرم‌ها: {bot.platform.join(", ")}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">
                        <FaCalendarAlt className="inline ml-2 text-indigo-500" /> تاریخ خرید: {bot.purchaseDate}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">
                        <FaClock className="inline ml-2 text-indigo-500" /> مهلت باقیمانده: {calculateRemainingDays(bot.expiryDate)} روز
                      </p>

                      <button
                        onClick={() => handleToggleBotStatus(bot.id)}
                        className={`mt-3 w-full py-1 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer ${
                          bot.active
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                      >
                        {bot.active ? (
                          <>
                            <FaPowerOff /> غیرفعال کردن ربات
                          </>
                        ) : (
                          <>
                            <FaPlay /> فعال کردن ربات
                          </>
                        )}
                      </button>
                    </div>
                  ))
              ) : (
                <p className="text-center text-gray-500 dark:text-gray-400">هیچ ربات فعالی ندارد</p>
              )}
            </div>

            <div className="mt-2 text-center">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}