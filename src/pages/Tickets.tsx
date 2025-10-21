import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaClock, FaEnvelope, FaReply, FaTrash, FaPlus } from "react-icons/fa";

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

  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "open" | "answered" | "closed"
  >("all");
  const [isTicketFormActive, setIsFormActive] = useState(false);
  const [newTicketSubject, setNewTicketSubject] = useState("");
  const [newTicketMessage, setNewTicketMessage] = useState("");

  // Filter tickets by search and status
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.subject.includes(searchTerm) ||
      ticket.user.includes(searchTerm) ||
      ticket.messages[0].text.includes(searchTerm);

    const matchesStatus =
      statusFilter === "all" || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
      date: new Date().toLocaleString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedTicket = {
      ...selectedTicket,
      messages: [...selectedTicket.messages, updatedMessage],
      status: "answered",
    };

    // setTickets((prev) =>
    //   prev.map((t) => (t.id === selectedTicket.id ? updatedTicket : t))
    // );

    // setSelectedTicket(updatedTicket : );
    // setReplyText("");
  };

  const handleStatusChange = (
    id: number,
    status: "open" | "answered" | "closed"
  ) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status });
    }
  };

  const deleteTicket = (ticketId: number) => {
    if (confirm("آیا از حذف این تیکت اطمینان دارید؟")) {
      setTickets(tickets.filter((ticket) => ticket.id !== ticketId));
      if (selectedTicket?.id === ticketId) {
        closeModal();
      }
    }
  };

  const handleNewTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject || !newTicketMessage) {
      alert("لطفاً عنوان و متن تیکت را وارد کنید.");
      return;
    }

    const newTicket: Ticket = {
      id: Date.now(),
      user: "ادمین",
      subject: newTicketSubject,
      status: "open",
      date: new Date().toLocaleDateString("fa-IR"),
      messages: [
        {
          sender: "admin",
          text: newTicketMessage,
          date: new Date().toLocaleString("fa-IR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    };

    setTickets([newTicket, ...tickets]);
    setIsFormActive(false);
    setNewTicketSubject("");
    setNewTicketMessage("");
    alert("تیکت جدید با موفقیت ایجاد شد!");
  };

  return (
    <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900 min-h-screen">
      <Sidebar />
      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900"
      >
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
          {/* Header and search */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
              تیکت‌ها ({filteredTickets.length})
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="جستجو در تیکت‌ها..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                           dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* New ticket button */}
              <button
                type="button"
                className="bg-indigo-600 py-2 px-4 rounded-lg text-white cursor-pointer 
                         hover:bg-indigo-700 transition-colors flex items-center gap-2"
                onClick={() => setIsFormActive(true)}
              >
                <FaPlus className="text-sm" />
                تیکت جدید
              </button>
            </div>
          </div>

          {/* Status filter */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { value: "all", label: "همه" },
              { value: "open", label: "باز" },
              { value: "answered", label: "پاسخ داده شده" },
              { value: "closed", label: "بسته شده" },
            ].map((status) => (
              <button
                key={status.value}
                onClick={() => setStatusFilter(status.value as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  statusFilter === status.value
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>

          {/* Tickets list */}
          {filteredTickets.length === 0 ? (
            <div className="text-center py-12">
              <FaEnvelope className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                {searchTerm || statusFilter !== "all"
                  ? "تیکتی با این مشخصات یافت نشد."
                  : "هنوز هیچ تیکتی ایجاد نکرده‌اید."}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="bg-gradient-to-l from-indigo-500 to-purple-600 dark:from-gray-700 
                           dark:to-gray-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FaEnvelope className="text-white text-lg" />
                        <h4 className="text-lg font-semibold text-white line-clamp-1">
                          {ticket.subject}
                        </h4>
                      </div>

                      <div className="text-gray-200 text-sm mb-2">
                        <span className="font-semibold text-white">کاربر:</span>{" "}
                        {ticket.user}
                      </div>

                      <p className="text-gray-200 text-sm line-clamp-2">
                        {ticket.messages[0].text}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2">
                      <span
                        className={`px-3 py-1 rounded-md text-xs font-semibold ${
                          ticket.status === "open"
                            ? "bg-green-100 text-green-700"
                            : ticket.status === "answered"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {ticket.status === "open"
                          ? "باز"
                          : ticket.status === "answered"
                          ? "پاسخ داده شده"
                          : "بسته شده"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-4">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <FaClock />
                      <span>{ticket.date}</span>
                      <span className="text-gray-300">•</span>
                      <span>{ticket.messages.length} پیام</span>
                    </div>

                    <div className="flex gap-2">
                      {ticket.status !== "closed" && (
                        <button
                          onClick={() => {
                            openModal(ticket);
                            setTimeout(() => {
                              document.querySelector("textarea")?.focus();
                            }, 100);
                          }}
                          className="bg-green-500 text-white py-2 px-4 rounded-lg text-sm font-medium 
                                   hover:bg-green-600 transition-colors flex items-center gap-2"
                        >
                          <FaReply className="text-xs" />
                          پاسخ
                        </button>
                      )}

                      <button
                        onClick={() => deleteTicket(ticket.id)}
                        className="bg-red-500 text-white py-2 px-4 rounded-lg text-sm font-medium 
                                 hover:bg-red-600 transition-colors flex items-center gap-2"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Ticket modal */}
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

                <div className="grid grid-cols-2 md:grid-cols-1 gap-1 text-sm mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      کاربر:
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 mr-2">
                      {" "}
                      {selectedTicket.user}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      تاریخ:
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 mr-2">
                      {" "}
                      {selectedTicket.date}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      وضعیت:
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 mr-2">
                      {selectedTicket.status === "open"
                        ? "باز"
                        : selectedTicket.status === "answered"
                        ? "پاسخ داده شده"
                        : "بسته شده"}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-600 dark:text-gray-400">
                      تعداد پیام‌ها:
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 mr-2">
                      {" "}
                      {selectedTicket.messages.length}
                    </span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto mb-4 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                  {selectedTicket.messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        msg.sender === "admin" ? "justify-start" : "justify-end"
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
                    className="h-[50px] flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 resize-none"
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

                <div className="mt-4 flex justify-between items-center">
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

                  <button
                    onClick={() => deleteTicket(selectedTicket.id)}
                    className="px-4 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                  >
                    حذف تیکت
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Create new ticket modal */}
          {isTicketFormActive && (
            <div className="fixed inset-0 flex items-center justify-center z-50">
              <div
                className="absolute inset-0 bg-[#242424a4] bg-opacity-50 backdrop-blur-sm"
                onClick={() => setIsFormActive(false)}
              ></div>

              <form
                onSubmit={handleNewTicketSubmit}
                className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-11/12 max-w-md p-6 z-10"
              >
                <h2 className="text-2xl text-center font-bold dark:text-gray-100 mb-6">
                  ایجاد تیکت جدید
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                      عنوان تیکت
                    </label>
                    <input
                      type="text"
                      value={newTicketSubject}
                      onChange={(e) => setNewTicketSubject(e.target.value)}
                      placeholder="عنوان تیکت را وارد کنید..."
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                               focus:ring-2 focus:ring-indigo-500 focus:outline-none 
                               dark:bg-gray-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">
                      متن تیکت
                    </label>
                    <textarea
                      value={newTicketMessage}
                      onChange={(e) => setNewTicketMessage(e.target.value)}
                      placeholder="متن تیکت خود را بنویسید..."
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                               resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none 
                               dark:bg-gray-700 dark:text-white"
                    ></textarea>
                  </div>
                </div>

                <div className="flex gap-2 mt-6">
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white 
                             py-2 px-4 rounded-lg font-semibold transition-colors"
                  >
                    ایجاد تیکت
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFormActive(false)}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white 
                             py-2 px-4 rounded-lg font-semibold transition-colors"
                  >
                    انصراف
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
