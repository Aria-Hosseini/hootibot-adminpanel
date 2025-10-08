import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

interface Session {
  id: string;
  device: string;
  ip: string;
  loginTime: string;
}

// سوییچ برای فعال‌سازی API واقعی
const USE_API = false;

export default function Sessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockSessions: Session[] = [
      {
        id: "1",
        device: "Chrome on Windows",
        ip: "192.168.1.10",
        loginTime: "2025-10-08 14:23",
      },
      {
        id: "2",
        device: "Safari on iPhone",
        ip: "192.168.1.22",
        loginTime: "2025-10-07 09:45",
      },
      {
        id: "3",
        device: "Firefox on Linux",
        ip: "10.0.0.5",
        loginTime: "2025-10-06 21:10",
      },
    ];

    if (USE_API) {
      fetch("/api/sessions")
        .then((res) => res.json())
        .then((data: Session[]) => {
          setSessions(data);
          setLoading(false);
        })
        .catch(() => {
          // fallback در صورت خطا
          setSessions(mockSessions);
          setLoading(false);
        });
    } else {
      setTimeout(() => {
        setSessions(mockSessions);
        setLoading(false);
      }, 1000);
    }
  }, []);

  const handleLogoutSession = async (sessionId: string) => {
    const confirmed = window.confirm("آیا مطمئن هستید که می‌خواهید این نشست را خارج کنید؟");

    if (!confirmed) return;

    if (USE_API) {
      try {
        await fetch(`/api/sessions/${sessionId}`, {
          method: "DELETE",
        });
      } catch (error) {
        console.error("خطا در حذف نشست:", error);
      }
    }

    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
  };

  return (
    <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900">
      <Sidebar />
      <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">نشست‌ها</h2>

        {loading ? (
          <p className="text-gray-600 dark:text-gray-300">در حال بارگذاری نشست‌ها...</p>
        ) : sessions.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-300">نشست فعالی وجود ندارد</p>
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <div key={session.id} className="flex flex-row md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 p-4 mb-3 
                  bg-gradient-to-r from-indigo-50 to-purple-50 
                  border border-indigo-100 rounded-xl shadow-sm 
                  hover:shadow-lg transition duration-300
                  dark:from-gray-700 dark:to-gray-800 dark:border-gray-700">

                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-100">دستگاه: {session.device}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">آی پی: {session.ip}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">زمان ورود: {session.loginTime}</p>
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => handleLogoutSession(session.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 cursor-pointer"
                  >
                    خروج از این دستگاه
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
