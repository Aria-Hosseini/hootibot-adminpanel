import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Tickets() {
  type Message = {
    sender: "user" | "admin";
    text: string;
    date: string;
  };

  type Ticket = {
    id: number;
    user: string;
    subject: string;
    status: "open" | "answered" | "closed";
    date: string;
    messages: Message[];
  };

  const initialTickets: Ticket[] = [
    {
      id: 1,
      user: "علی رضایی",
      subject: "مشکل ورود به حساب",
      status: "open",
      date: "1403/07/11",
      messages: [
        {
          sender: "user",
          text: "سلام. من نمی‌تونم وارد حسابم بشم.",
          date: "1403/07/11 - 12:30",
        },
      ],
    },
    {
      id: 2,
      user: "نگار احمدی",
      subject: "سؤال درباره اشتراک",
      status: "answered",
      date: "1403/07/12",
      messages: [
        {
          sender: "user",
          text: "می‌خواستم بدونم اشتراک طلایی چه امکاناتی داره؟",
          date: "1403/07/12 - 09:15",
        },
        {
          sender: "admin",
          text: "اشتراک طلایی شامل امکانات X و Y و Z است.",
          date: "1403/07/12 - 10:10",
        },
      ],
    },
  ];

  const statusStyles = {
    open: "bg-green-100 text-green-600 shadow-lg",
    answered: "bg-yellow-100 text-yellow-600 shadow-lg",
    closed: "bg-red-100 text-red-600 shadow-lg",
  };

  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState("");

  const openModal = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTicket(null);
    setReplyText("");
  };

  const handleReplySubmit = () => {
    if (!selectedTicket || replyText.trim() === "") return;

    const updatedMessage: Message = {
      sender: "admin",
      text: replyText,
      date: new Date().toLocaleString("fa-IR", { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedTicket = {
      ...selectedTicket,
      messages: [...selectedTicket.messages, updatedMessage],
      status: selectedTicket.status,
    };

    setTickets((prev) =>
      prev.map((t) => (t.id === selectedTicket.id ? updatedTicket : t))
    );

    setSelectedTicket(updatedTicket);
    setReplyText("");
  };

  const handleStatusChange = (
    id: number,
    status: "open" | "answered" | "closed"
  ) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );

    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status });
    }
  };

  return (
    <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900 min-h-screen">
      <Sidebar />
      <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          تیکت‌ها
        </h2>

        <div className="space-y-6">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 
                  border border-indigo-100 rounded-xl shadow-sm dark:from-gray-700 dark:to-gray-800 dark:border-gray-700 p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                {ticket.subject}
                </h3>
              <span
                className={`px-3 py-1 rounded-md text-sm font-semibold ${statusStyles[ticket.status]}`} >
                {ticket.status === "open"
                ? "باز"
                : ticket.status === "answered"
                ? "پاسخ داده شده"
                : "بسته"}
              </span>
            </div>

        <p className="text-gray-700 dark:text-gray-200 mb-3 font-bold">
          {ticket.messages[0].text}
        </p>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <span className="text-sm text-gray-800 bg-indigo-200 rounded-md  p-2">
          ارسال شده توسط: <strong>{ticket.user}</strong> - تاریخ: {ticket.date}
          </span>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <select
              className="w-full sm:w-auto px-3 py-2 rounded-xl border border-gray-500 dark:border-gray-600 bg-indigo-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-sm"
              value={ticket.status}
              onChange={(e) =>
              handleStatusChange(
              ticket.id,
              e.target.value as "open" | "answered" | "closed"
            )
          }
        >
        <option value="open">باز</option>
        <option value="answered">پاسخ داده شده</option>
        <option value="closed">بسته</option>
        </select>

        <button
          className="w-full sm:w-auto cursor-pointer px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          onClick={() => openModal(ticket)}>
        مشاهده
      </button>
      </div>
    </div>
  </div>

    ))}
</div>

        {modalOpen && selectedTicket && (
          <div className="fixed inset-0 bg-[#0000008a] flex justify-center items-center z-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl w-full max-w-2xl relative flex flex-col max-h-[85vh]">
              <button
                className="absolute top-4 left-4 text-gray-500 dark:text-gray-300 hover:text-gray-700"
                onClick={closeModal}
              >
                ✕
              </button>

              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 text-center">
                {selectedTicket.subject}
              </h3>

              <div className="flex-1 overflow-y-auto mb-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                {selectedTicket.messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.sender === "admin"
                        ? "justify-end"
                        : "justify-start"
                    } mb-3`}
                  >
                    <div
                      className={`max-w-[75%] px-4 py-2 rounded-2xl shadow ${
                        msg.sender === "admin"
                          ? "bg-indigo-500 text-white rounded-br-none"
                          : "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-bl-none"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <span className="block text-xs mt-1 text-gray-300 dark:text-gray-400">
                        {msg.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <textarea
                  className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 resize-none"
                  rows={2}
                  placeholder="پاسخ خود را بنویسید..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />

                <button
                  className="px-4 py-2 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition"
                  onClick={handleReplySubmit}
                >
                  ارسال
                </button>
              </div>

              <div className="mt-4 flex justify-end">
                <select
                  className="px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-indigo-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                  value={selectedTicket.status}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedTicket.id,
                      e.target.value as "open" | "answered" | "closed"
                    )
                  }
                >
                  <option value="open">باز</option>
                  <option value="answered">پاسخ داده شده</option>
                  <option value="closed">بسته</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
