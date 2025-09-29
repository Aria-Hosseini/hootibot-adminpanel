import Sidebar from "../components/Sidebar";

export default function Accounting() {
  return (
    <>
      <div className="flex flex-row-reverse dark:bg-gray-900">
        <Sidebar />
        <main>
          <h2>حسابداری</h2>
          حسابداری
        </main>
      </div>
    </>
  );
}
