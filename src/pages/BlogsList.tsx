import Sidebar from "../components/Sidebar";
import { FaEye, FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ArticleContext } from "../context/ArticleContext";
import type { Article } from "../context/ArticleContext";
import { MdFactCheck } from "react-icons/md";

export default function BlogsList() {
  const { articles, updateArticle, addArticle } = useContext(ArticleContext);
  const navigate = useNavigate();

  const handleDelete = async (id: number) => {
    if (!confirm("آیا مطمئن هستید که می‌خواهید این مقاله حذف شود؟")) return;

    try {
      await fetch(`api address${id}`, {
        method: "DELETE",
      });

      updateArticleListAfterDelete(id);

      alert("✅ مقاله با موفقیت حذف شد!");
    } catch (err) {
      console.error(err);
      alert("❌ خطا در حذف مقاله از سرور!");
    }
  };

  const updateArticleListAfterDelete = (id: number) => {
    const updatedList = articles.filter((a) => a.id !== id);

    updateArticlesInContext(updatedList);
  };

  const updateArticlesInContext = (updatedList: Article[]) => {
    addArticle({} as Article);
    updatedList.forEach((a) => updateArticle(a));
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
        <div className="flex flex-row items-center justify-between">
          <h2 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-100">
            همه مقالات
          </h2>
          <button
            onClick={() => navigate("/blog/new-blog")}
            className="px-5 py-2 text-sm rounded-xl font-semibold transition-all mb-5 shadow-md text-indigo-700 hover:bg-indigo-500 hover:text-gray-100 border border-indigo-700 cursor-pointer"
          >
            <FaPlus className="inline ml-1 "/>
            مقاله جدید
          </button>
        </div>

        <div className="py-1 flex flex-row space-x-1 pb-2">
          <MdFactCheck size={22} className="text-gray-700 dark:text-amber-50" />
          <span className="text-gray-800 dark:text-amber-50">
            تعداد مقالات:{" "}
          </span>
          <span className="text-gray-800 dark:text-amber-50">
            {articles.length}
          </span>
        </div>

        {articles.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-center">
            هنوز مقاله‌ای منتشر نشده
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg flex flex-col justify-between transition hover:shadow-xl "
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    ✍️ نویسنده: {article.author} | 🏷️ دسته: {article.category}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    📅 تاریخ: {article.date}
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
                    className="flex items-center cursor-pointer gap-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition"
                  >
                    <FaEye /> نمایش
                  </button>
                  <button
                    onClick={() => handleEdit(article)}
                    className="flex items-center cursor-pointer gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition"
                  >
                    <FaEdit /> ویرایش
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="flex items-center cursor-pointer gap-2 px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition"
                  >
                    <FaTrash /> حذف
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
