import { Link } from "react-router-dom";
import Input from "../components/Input";

export default function Login() {
  return (
    <div
      className="bg-gray-800 dark:bg-gray-900 text-gray-800 dark:text-gray-100 h-screen flex justify-center items-center bg-[linear-gradient(to_right,#73737320_1px,transparent_1px),linear-gradient(to_bottom,#73737320_1px,transparent_1px)] 
      bg-[size:20px_20px] "
    >
      <div className="bg-gray-900 dark:bg-gray-800 pt-8 pb-4 px-4 max-w-md w-[80%] rounded-3xl border border-[#ffffff20] text-center">
        <form>
          <h1 className=" text-3xl font-bold text-amber-50">ورود</h1>
          <Input type="mobile" />

          <Input type="password" />

          <button
            type="submit"
            className="mt-8 bg-indigo-700 text-amber-50 dark:bg-gray-700 py-2 px-4 border border-[#ffffff20] rounded hover:bg-indigo-600 cursor-pointer transition-colors"
          >
            ورود
          </button>

          <p className="text-right mt-6 text-sm text-amber-50">
            حساب کاربری ندارید؟{" "}
            <Link
              to="/register/real"
              className="text-indigo-400"
            >
              ایجاد حساب
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
