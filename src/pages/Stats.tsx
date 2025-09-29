import Linechart from "../components/charts/Linechart";
import Sidebar from "../components/Sidebar";

export default function Stats() {
  return (
    <>
      <div className="flex flex-row-reverse">
        <Sidebar />
        <main dir="rtl" className="flex-1 p-6 bg-gray-50">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">آمار</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <Linechart />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md">
              <Linechart />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
