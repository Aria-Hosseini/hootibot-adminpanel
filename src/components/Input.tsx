import type { ChangeEvent } from "react";

interface InputPropsType {
  type: "mobile" | "password" | "repeatPassword" | "name" | "companyName";
  value?: string;
  onChange?: (e: ChangeEvent) => void;
}

const types = {
  password: "password",
  repeatPassword: "password",
  mobile: "text",
  name: "text",
  companyName: "text",
};

const placeholders = {
  password: "رمز عبور خود را وارد کنید",
  repeatPassword: "رمز عبور خود را تکرار کنید",
  mobile: "شماره موبایل یا ایمیل خود را وارد کنید",
  name: "نام و نام خانوادگی خود را وارد کنید",
  companyName: "نام شرکت خود را وارد کنید",
};

export default function Input({ type, value, onChange }: InputPropsType) {
  return (
    <input
      type={types[type]}
      placeholder={placeholders[type]}
      className={`${
        type === "name" || type === "companyName" ? "text-right" : ""
      } placeholder:text-right placeholder:text-gray-300 w-full h-12 dark:bg-gray-700 outline-none px-4 rounded-lg mt-4 border border-[#ffffff20]`}
      value={value}
      onChange={onChange}
    />
  );
}
