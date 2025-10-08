import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function Register() {
  const [accountType, setAccountType] = useState<"حقیقی" | "حقوقی">("حقیقی");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="bg-gray-900 dark:bg-gray-950 text-gray-200 h-screen flex justify-center items-center relative overflow-hidden select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6b728040_1px,transparent_1px),linear-gradient(to_bottom,#6b728040_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-3xl rounded-full -top-40 -left-40 animate-pulse" />
      <div className="absolute w-[400px] h-[400px] bg-pink-600/20 blur-3xl rounded-full -bottom-40 -right-40 animate-pulse" />

      <div className="relative z-10 bg-gray-800/80 backdrop-blur-lg border border-purple-500/30 shadow-2xl rounded-3xl px-8 pt-5 pb-6 w-[90%] max-w-md">
        <h2
          dir="rtl"
          className="text-2xl text-center font-bold text-purple-400 mb-8 tracking-wider"
        >
          ثبت‌نام
        </h2>

        <form dir="rtl" className="space-y-1 text-right">
          <div>
            <label className="block mb-2 text-sm text-gray-300">
              نوع حساب کاربری
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setAccountType("حقیقی")}
                className={`flex-1 py-2 rounded-xl border transition-all cursor-pointer ${
                  accountType === "حقیقی"
                    ? "bg-purple-600 border-purple-500 text-white"
                    : "bg-gray-900 border-gray-600 text-gray-300 hover:border-purple-400"
                }`}
              >
                حقیقی
              </button>
              <button
                type="button"
                onClick={() => setAccountType("حقوقی")}
                className={`flex-1 py-2 rounded-xl border transition-all cursor-pointer ${
                  accountType === "حقوقی"
                    ? "bg-purple-600 border-purple-500 text-white"
                    : "bg-gray-900 border-gray-600 text-gray-300 hover:border-purple-400"
                }`}
              >
                حقوقی (شرکت)
              </button>
            </div>
          </div>

          {accountType === "حقیقی" && (
            <>
              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  placeholder="رضا عزیزی"
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
                />
              </div>
            </>
          )}

          {accountType === "حقوقی" && (
            <>
              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  نام شرکت
                </label>
                <input
                  type="text"
                  placeholder="شرکت سرما سازان"
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  نام فرد ثبت‌نام‌کننده
                </label>
                <input
                  type="text"
                  placeholder="نیما رضایی"
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
                />
              </div>
            </>
          )}

          <div>
            <label className="block mb-2 text-sm text-gray-300">
              شماره موبایل
            </label>
            <input
              dir="rtl"
              type="tel"
              placeholder="09123456789"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
            />
          </div>

          <div className="relative">
            <label className="block mb-2 text-sm text-gray-300">
              رمز عبور (حداقل ۸ کاراکتر)
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full px-4 py-3 pl-10 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
            />
            <div
              className="absolute top-11 left-3 text-gray-400 hover:text-purple-400 cursor-pointer transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </div>
          </div>

          <div className="relative">
            <label className="block mb-2 text-sm text-gray-300">
              تکرار رمز عبور
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full px-4 py-3 pl-10 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
            />
            <div
              className="absolute top-11 left-3 text-gray-400 hover:text-purple-400 cursor-pointer transition-colors"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? (
                <FiEyeOff size={20} />
              ) : (
                <FiEye size={20} />
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 cursor-pointer shadow-lg hover:shadow-purple-500/30"
          >
            ثبت‌نام
          </button>

          <div className="mt-6 text-sm text-gray-400 text-center">
            حساب کاربری دارید؟{" "}
            <Link to={"/login"}>
              <span className="text-purple-500 hover:text-purple-400 font-bold">
                وارد شوید
              </span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
