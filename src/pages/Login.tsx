import { useState } from "react";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-gray-900 dark:bg-gray-950 text-gray-200 h-screen flex justify-center items-center relative overflow-hidden select-none">

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6b728040_1px,transparent_1px),linear-gradient(to_bottom,#6b728040_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-3xl rounded-full -top-40 -left-40 animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-600/20 blur-3xl rounded-full -bottom-40 -right-40 animate-pulse"></div>

      <div className="relative z-10 bg-gray-800/80 backdrop-blur-lg border border-purple-500/30 shadow-2xl rounded-3xl px-8 pt-10 pb-6 w-[90%] max-w-md">

        <h2 dir="rtl" className="text-2xl text-center font-bold text-purple-400 mb-8 tracking-wider">ورود به حساب کاربری</h2>

        <form className="space-y-6">
          <div className="text-right">
            <label htmlFor="username" className="block mb-2 text-sm text-gray-300">شماره یا ایمیل خود را وارد کنید</label>
            <input
              dir="rtl"
              id="username"
              type="text"
              placeholder="09123456789"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 border border-gray-600 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-600 transition-all text-gray-100 placeholder-gray-400"
            />
          </div>

          <div className="text-right relative">
            <label htmlFor="password" className="block mb-2 text-sm text-gray-300">رمز عبور</label>
            <input
              dir="rtl"
              id="password"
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

          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r bg-purple-600 hover:bg-purple-700 text-white cursor-pointer font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-purple-500/30"
          >
            ورود
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-400 text-center">
          حساب کاربری ندارید؟{" "}
          <Link to={"/register"}>
            <span className="text-purple-500 hover:text-purple-400 font-bold">ثبت نام کنید</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
