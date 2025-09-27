
export default function Topbar() {
  return (
    <header
      dir="rtl"
      className="h-16 bg-[#7c3aed] text-white flex items-center justify-between px-4 shadow-md"
    >
      <div className="flex items-center gap-3">
        
        <span className="font-bold text-lg"> پنل مدیریت ربات ها</span>
      </div>

      <div className="flex items-center gap-4">
        <span>مدیر</span>
      </div>
    </header>
  );
}
