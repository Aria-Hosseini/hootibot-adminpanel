import Linechart from "../components/charts/Linechart";
import Sidebar from "../components/Sidebar";

export default function Stats() {
  return (
    <>
      <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900">
        <Sidebar />
        <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">آمار</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
            <Linechart />
            </div>
          <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
            <Linechart />
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
            <Linechart />
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800 h-[300px] sm:h-auto">
            <Linechart />
          </div>
          </div>

        </main>
      </div>
    </>
  );
}
