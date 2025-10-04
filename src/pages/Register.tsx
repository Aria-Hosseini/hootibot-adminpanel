import { Link } from "react-router-dom";
import Input from "../components/Input";

interface RegisterPropsType {
  type: "real" | "legal";
}

export default function Register({ type }: RegisterPropsType) {
  return (
    <div
      className="bg-gray-800 dark:bg-gray-900 text-gray-800 dark:text-gray-100 h-screen flex justify-center items-center bg-[linear-gradient(to_right,#73737320_1px,transparent_1px),linear-gradient(to_bottom,#73737320_1px,transparent_1px)] 
bg-[size:20px_20px] "
    >
      <div className="bg-gray-900 dark:bg-gray-800 pt-8 pb-4 px-4 max-w-md w-[80%] rounded-3xl border border-[#ffffff20] text-center">
        <form>
          <h1 className=" text-3xl font-bold text-amber-50">ثبت نام</h1>
          <Input type="name" />
          <Input type="mobile" />
          <Input type="password" />
          <Input type="repeatPassword" />
          {type === "legal" && <Input type="companyName" />}

          <button
            type="submit"
            className="bg-indigo-700 text-amber-50 mt-8 dark:bg-gray-700 py-2 px-4 border border-[#ffffff20] rounded hover:bg-indigo-600 cursor-pointer transition-colors"
          >
            ثبت نام
          </button>

          <div className="mt-6 text-sm flex flex-row-reverse justify-between text-amber-50">
            <p className="">
              حساب کاربری دارید؟{" "}
              <Link
                to="/login"
                className="text-indigo-400"
              >
                ورود
              </Link>
            </p>
            <Link
              to={`/register/${type === "real" ? "legal" : "real"}`}
              className="text-indigo-400"
            >
              ورود اشخاص {type === "real" ? "حقوقی" : "حقیقی"}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
