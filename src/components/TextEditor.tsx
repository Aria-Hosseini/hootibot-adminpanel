import { useRef, useState } from "react";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaAlignRight,
  FaAlignCenter,
  FaAlignLeft,
  FaHighlighter,
  FaPalette,
  FaLink,
  FaUnlink,
  FaEraser,
} from "react-icons/fa";
import { MdFormatSize } from "react-icons/md";

export default function ModernTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState("#000000");
  const [highlight, setHighlight] = useState("#ffff00");
  const [heading, setHeading] = useState("p");
  const [fontSize, setFontSize] = useState("16px");

  const exec = (command: string, val?: string) => {
    document.execCommand(command, false, val);
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const handleInput = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const handleKeyUp = () => {
    if (editorRef.current) {
      const text = editorRef.current.innerText.trim();
      const isPersian = /[\u0600-\u06FF]/.test(text);
      editorRef.current.style.direction = isPersian ? "rtl" : "ltr";
      editorRef.current.style.textAlign = isPersian ? "right" : "left";
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2 p-3 bg-gray-100 dark:bg-zinc-800 rounded-t-xl border border-gray-300 dark:border-zinc-700">
        <button onClick={() => exec("bold")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaBold />
        </button>
        <button onClick={() => exec("italic")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaItalic />
        </button>
        <button onClick={() => exec("underline")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaUnderline />
        </button>
        <button onClick={() => exec("justifyRight")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaAlignRight />
        </button>
        <button onClick={() => exec("justifyCenter")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaAlignCenter />
        </button>
        <button onClick={() => exec("justifyLeft")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaAlignLeft />
        </button>

        <select
          value={heading}
          onChange={(e) => {
            setHeading(e.target.value);
            exec("formatBlock", e.target.value);
          }}
          className="border border-gray-300 dark:border-zinc-600 rounded p-1 bg-gray-50 dark:bg-zinc-900 text-sm"
        >
          <option value="p">پاراگراف</option>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="h4">H4</option>
          <option value="h5">H5</option>
          <option value="h6">H6</option>
        </select>

        <div className="flex items-center gap-1">
          <MdFormatSize />
          <input
            type="number"
            min={10}
            max={50}
            value={parseInt(fontSize)}
            onChange={(e) => {
              const size = `${e.target.value}px`;
              setFontSize(size);
              exec("fontSize", "7");
              const fonts = document.getElementsByTagName("font");
              for (let i = 0; i < fonts.length; i++) {
                if (fonts[i].size === "7") {
                  fonts[i].removeAttribute("size");
                  fonts[i].style.fontSize = size;
                }
              }
            }}
            className="w-14 border border-gray-300 dark:border-zinc-600 rounded p-1 bg-gray-50 dark:bg-zinc-900 text-sm"
          />
        </div>

        <label className="flex items-center gap-2">
          <FaPalette />
          <input
            type="color"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
              exec("foreColor", e.target.value);
            }}
          />
        </label>

        <label className="flex items-center gap-2">
          <FaHighlighter />
          <input
            type="color"
            value={highlight}
            onChange={(e) => {
              setHighlight(e.target.value);
              exec("backColor", e.target.value);
            }}
          />
        </label>

        <button
          onClick={() => {
            const url = prompt("آدرس لینک را وارد کنید:");
            const selection = window.getSelection();
            if (url && selection && !selection.isCollapsed) {
              exec("createLink", url);
              setTimeout(() => {
                const links = editorRef.current?.getElementsByTagName("a");
                if (links && links.length > 0) {
                  const last = links[links.length - 1];
                  last.setAttribute("target", "_blank");
                  last.setAttribute("rel", "noopener noreferrer");
                }
                if (editorRef.current) onChange(editorRef.current.innerHTML);
              }, 0);
            } else alert("ابتدا بخشی از متن را انتخاب کنید.");
          }}
          className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded"
        >
          <FaLink />
        </button>

        <button onClick={() => exec("unlink")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaUnlink />
        </button>

        <button onClick={() => exec("removeFormat")} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded">
          <FaEraser />
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        dir="auto"
        onInput={handleInput}
        onKeyUp={handleKeyUp}
        dangerouslySetInnerHTML={{ __html: value }}
        className="min-h-[250px] p-4 border border-t-0 border-gray-300 dark:border-zinc-700 rounded-b-xl bg-white dark:bg-zinc-700 text-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      ></div>
    </div>
  );
}
