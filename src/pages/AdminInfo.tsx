import { useState, type ChangeEvent } from "react";
import { FiArrowRight } from "react-icons/fi";

export default function AdminInfo() {
  const [adminData, setAdminData] = useState({
    firstName: "آریا",
    lastName: "حسینی",
    phone: "09123456789",
    email: "admin@hootibot.ir",
    role: "ادمین",
    profileImage: "/default-avatar.png",
  });

  const [editMode, setEditMode] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAdminData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAdminData((prev) => ({
          ...prev,
          profileImage: event.target?.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setEditMode(false);
    alert("✅ اطلاعات با موفقیت ذخیره شد");
  };

  return (
    <div
      dir="rtl"
      className="h-200 flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors"
    >
      <div className="w-150 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 mx-3 sm:mx-auto relative">

        <button
          onClick={() => window.history.back()}
          className="absolute top-4 right-4 flex items-center gap-1 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 transition">
          <span className="text-sm font-medium cursor-pointer">بازگشت <FiArrowRight className="text-xl inline" /></span>
        </button>

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-amber-100">
          اطلاعات کاربری ادمین
        </h2>

        <div className="flex flex-col items-center mb-6 mt-4">
          <img
            src={adminData.profileImage}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 shadow-md"
          />
          <label className="mt-3 text-sm text-indigo-600 cursor-pointer hover:text-indigo-700 transition">
            تغییر عکس پروفایل
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="space-y-4 text-gray-700 dark:text-amber-50">
          <div>
            <label className="block text-sm mb-1">نام</label>
            <input
              type="text"
              name="firstName"
              value={adminData.firstName}
              onChange={handleChange}
              disabled={!editMode}
              className={`w-full border rounded-lg p-2 focus:outline-none transition ${
                editMode
                  ? "border-indigo-500 bg-white dark:bg-gray-700"
                  : "bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
              }`}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">نام خانوادگی</label>
            <input
              type="text"
              name="lastName"
              value={adminData.lastName}
              onChange={handleChange}
              disabled={!editMode}
              className={`w-full border rounded-lg p-2 focus:outline-none transition ${
                editMode
                  ? "border-indigo-500 bg-white dark:bg-gray-700"
                  : "bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
              }`}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">شماره موبایل</label>
            <input
              type="text"
              value={adminData.phone}
              disabled
              className="w-full border rounded-lg p-2 bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">ایمیل</label>
            <input
              type="email"
              value={adminData.email}
              disabled
              className="w-full border rounded-lg p-2 bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">نقش کاربر</label>
            <input
              type="text"
              value={adminData.role}
              disabled
              className="w-full border rounded-lg p-2 bg-gray-100 dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 font-semibold cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex justify-center mt-8">
          {editMode ? (
            <button
              onClick={handleSave}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium cursor-pointer"
            >
              ذخیره تغییرات
            </button>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="bg-gray-200 dark:bg-gray-700 cursor-pointer text-gray-800 dark:text-white px-6 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium"
            >
              ویرایش اطلاعات
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
