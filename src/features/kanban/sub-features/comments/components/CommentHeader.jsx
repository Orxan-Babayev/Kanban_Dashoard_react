import React from "react";

export const CommentHeader = ({ onClose, taskId }) => {
  return (
    <div className="h-12 px-4 border-b border-[#2e2e30] flex justify-between items-center bg-[#1c1c1c]  ">
      <div className="flex items-center gap-2 text-[13px] text-zinc-400 font-medium ">
        <MessageSquare size={14} />
        <span>Discussion - PRO-{taskId.slice(0, 6)} </span>
      </div>
      <button className="p-1.5 hover:bg-[#2e2e30] rounded transition-colors text-zinc-400  ">
        <X size={16} onClick={onClose} />
      </button>
    </div>
  );
};
