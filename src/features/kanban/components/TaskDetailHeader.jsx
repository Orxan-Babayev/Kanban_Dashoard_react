import { X } from "lucide-react";
import React from "react";

export const TaskDetailHeader = ({ task, onClose }) => {
  return (
    <>
      <button
        className=" absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 p-1 hover:bg-[#222326] rounded-md border border-transparent hover:border-[#2e2e30] transition-all cursor-pointer "
        onClick={onClose}
      >
        <X size={16} />
      </button>

      <div className="mb-2">
        <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold ">
          Task Detallar
        </span>
        <h2 className=" text-lg font-medium text-zinc-100 mt-1 mb-4  ">
          {task?.title || "Basliqsiz Tapsiriq "}{" "}
        </h2>
        <p className=" text-smctext-zinc-400 mb-6 leading-relaxed ">
          {task?.description || "Hec bir tesvir eave edilmeyib"}{" "}
        </p>
      </div>
    </>
  );
};
