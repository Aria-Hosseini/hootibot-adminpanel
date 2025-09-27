import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex flex-row-reverse">
      <Sidebar />

      <main dir="rtl" className="flex-1 p-6 bg-gray-50">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">داشبورد مدیریت</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-start">
            <span className="text-gray-500 text-sm">مشتریان</span>
            <span className="text-2xl font-bold text-[#7c3aed]">1,245</span>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-start">
            <span className="text-gray-500 text-sm">ربات های فعال</span>
            <span className="text-2xl font-bold text-[#06b6d4]">320</span>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-start">
            <span className="text-gray-500 text-sm">درآمد</span>
            <span className="text-2xl font-bold text-green-500">45,800,000 تومان</span>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-start">
            <span className="text-gray-500 text-sm">اعلان‌ها</span>
            <span className="text-2xl font-bold text-red-500">12</span>
          </div>
        </div>

        <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">آخرین فعالیت‌ها</h2>
          <table className="w-full text-right text-gray-600">
            <thead>
              <tr className="border-b">
                <th className="p-2">کاربر</th>
                <th className="p-2">فعالیت</th>
                <th className="p-2">تاریخ</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2">علی</td>
                <td className="p-2">ورود به سیستم</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۴</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2">نگار</td>
                <td className="p-2">ثبت ربات جدید</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۳</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-2">رضا</td>
                <td className="p-2">ویرایش پروفایل</td>
                <td className="p-2">۱۴۰۴/۰۷/۰۲</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
