import Sidebar from "../components/Sidebar";

export default function Setting() {

  return (
    <div className="flex flex-row-reverse">
      <Sidebar />
      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          تنظیمات
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
        </div>
      </main>
    </div>
  );
}
