import { useContext } from "react";
import Sidebar from "../components/Sidebar";
import { FaEye, FaTrash, FaEdit } from "react-icons/fa";
import { ArticleContext, type Article } from "../context/ArticleContext";
import { useNavigate } from "react-router-dom";

export default function BlogsList() {
  const { articles, updateArticle } = useContext(ArticleContext);
  const navigate = useNavigate();

  const handleDelete = (id: number) => {
    if (confirm("آیا مطمئن هستید که می‌خواهید این مقاله حذف شود؟")) {
      updateArticle({ id } as Article);
    }
  };

  const handleEdit = (article: Article) => {
    navigate("/blog/new-blog", { state: { article } });
  };

  const handleView = (id: number) => {
    alert("نمایش مقاله با آیدی: " + id);
  };

  return (
    <div className="flex dark:bg-gray-900 min-h-screen flex-col md:flex-row-reverse">
      <Sidebar />
      <main dir="rtl" className="flex-1 p-6 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          همه مقالات
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-zinc-800 p-5 rounded-2xl shadow-lg flex flex-col justify-between "
            >
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  نویسنده: {article.author} | دسته: {article.category}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  تاریخ: {article.date}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {article.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handleView(article.id)}
                  className="flex items-center gap-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
                >
                  <FaEye /> نمایش
                </button>
                <button
                  onClick={() => handleEdit(article)}
                  className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                >
                  <FaEdit /> ویرایش
                </button>
                <button
                  onClick={() => handleDelete(article.id)}
                  className="flex items-center gap-2 px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                >
                  <FaTrash /> حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
