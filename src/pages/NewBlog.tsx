import { useState, useContext } from "react";
import Sidebar from "../components/Sidebar";
import TextEditor from "../components/TextEditor";
import { useNavigate, useLocation } from "react-router-dom";
import { ArticleContext } from "../context/ArticleContext";

export default function NewBlog() {
  const navigate = useNavigate();
  const location = useLocation();
  const articleToEdit = location.state?.article;

  const [title, setTitle] = useState(articleToEdit?.title || "");
  const [content, setContent] = useState(articleToEdit?.content || "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(articleToEdit?.tags || []);
  const [author, setAuthor] = useState(articleToEdit?.author || "");
  const [category, setCategory] = useState(articleToEdit?.category || "");
  const [seoTitle, setSeoTitle] = useState(articleToEdit?.seoTitle || "");
  const [metaDescription, setMetaDescription] = useState(
    articleToEdit?.metaDescription || ""
  );
  const [focusKeyword, setFocusKeyword] = useState(
    articleToEdit?.focusKeyword || ""
  );
  const [coverImage, setCoverImage] = useState<string | null>(
    articleToEdit?.coverImage || null
  );

  const { addArticle, updateArticle } = useContext(ArticleContext);

  const categoryOptions = ["متفرقه", "هوش مصنوعی", "چت بات", "آموزش"];

  const handleCategoryChange = (selectedCat: string) => setCategory(selectedCat);

  const handleTagKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  // 🟢 بررسی اینکه همه فیلدها پر شدن
  const allFieldsFilled =
    title &&
    content &&
    tags.length > 0 &&
    category &&
    author &&
    seoTitle &&
    metaDescription &&
    focusKeyword &&
    coverImage; // کاور هم اضافه شد

  const handleSubmit = async () => {
    const articleData = {
      id: articleToEdit?.id || Date.now(),
      title,
      content,
      tags,
      category,
      author,
      seoTitle,
      metaDescription,
      focusKeyword,
      coverImage,
      date: new Date().toLocaleDateString("fa-IR"),
    };

    try {
      await fetch("api address", {
        method: articleToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(articleData),
      });

      if (articleToEdit) updateArticle(articleData);
      else addArticle(articleData);

      alert(articleToEdit ? "✅ مقاله بروزرسانی شد!" : "✅ مقاله منتشر شد!");
      navigate("/blog/blogs-list");
    } catch (err) {
      console.error(err);
      alert("❌ مشکلی در ارسال مقاله پیش آمد!");
    }
  };

  // 🟣 تابع آپلود تصویر کاور
  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col md:flex md:flex-row-reverse dark:bg-gray-900 min-h-screen">
      <Sidebar />

      <main
        dir="rtl"
        className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100"
      >
        <div className="flex flex-col sm:flex-row justify-between mb-6 gap-3">
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={!allFieldsFilled}
              className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-md ${
                allFieldsFilled
                  ? "bg-indigo-700 hover:bg-blue-700/50 text-white cursor-pointer"
                  : "bg-gray-400 text-gray-200 cursor-not-allowed"
              }`}
            >
              {articleToEdit ? "بروزرسانی مقاله" : "انتشار مقاله"}
            </button>

            <button
              onClick={() => navigate("/blog/blogs-list")}
              className="px-6 py-3 rounded-xl font-semibold transition-all shadow-md text-indigo-700 hover:bg-indigo-500 hover:text-gray-100 border border-indigo-700 cursor-pointer"
            >
              مشاهده همه مقالات
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-6">
            <div>
              <label className="block mb-2 text-sm font-semibold">
                عنوان مقاله
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="عنوان مقاله را وارد کنید..."
              />
            </div>

            {/* 🟣 آپلود کاور مقاله */}
            <div>
              <label className="block mb-2 text-sm font-semibold">
                تصویر کاور مقاله
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverChange}
                className="w-full p-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 cursor-pointer"
              />
              {coverImage && (
                <div className="mt-3">
                  <img
                    src={coverImage}
                    alt="کاور مقاله"
                    className="rounded-lg shadow-md max-h-64 object-cover"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold">
                متن مقاله
              </label>
              <TextEditor value={content} onChange={setContent} />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold">تگ‌ها</label>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyPress}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="برای افزودن تگ Enter را بزنید..."
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {tags.map((tag, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm transition-all hover:scale-105"
                    >
                      #{tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block mb-3 text-sm font-semibold">
                دسته‌بندی مقاله
              </label>
              <div className="flex flex-wrap gap-3">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all border ${
                      category === cat
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-zinc-600 hover:bg-blue-100 dark:hover:bg-gray-700 hover:text-blue-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <label className="block mb-2 text-sm font-semibold">
                عنوان نمایشی در گوگل (SEO Title)
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="مثلاً: راهنمای جامع هوش مصنوعی برای مبتدی‌ها"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold">
                توضیحات متا (Meta Description)
              </label>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="توضیح کوتاهی که زیر عنوان مقاله در نتایج گوگل نمایش داده می‌شود..."
              ></textarea>
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold">
                کلمه کلیدی پست (Focus Keyword)
              </label>
              <input
                type="text"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="مثلاً: هوش مصنوعی"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold">
                نام نویسنده
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="نام نویسنده"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
