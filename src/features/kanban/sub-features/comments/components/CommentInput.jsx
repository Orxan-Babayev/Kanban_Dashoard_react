import React, { useState } from "react";
import { useAddComment } from "../hooks/useComments";

export const CommentInput = ({ replyTo, setReplyTo, taskId }) => {
  const [taskComment, setTaskComment] = useState("");
  const addCommentMutation = useAddComment(taskId);

  const handleSend = () => {
    if (!taskComment.trim()) return;

    addCommentMutation.mutate(
      { text: taskComment.trim(), parentId: replyTo ? replyTo.id : null },
      {
        onSuccess: () => {
          setTaskComment("");
          setReplyTo(null);
        },
      },
    );
  };

  return (
    <div className="  p-3 bg-[#151516] border-t border-[#2e2e30] ">
      {replyTo && (
        <div className="flex justify-between items-center bg-[#1c1c1e] border border-b-0 border-[#2e2e30] rounded-t-lg px-3 py-1.5 text-[11px] text-zinc-400 animate-fadeIn ">
          <div className="flex items-center gap-1.5">
            <Reply size={12} className="text-[#5e6ad2" />
            <span className="text-zinc-200 ">
              Replying to @{replyTo.profiles.full_name || "User"}{" "}
            </span>
          </div>
          <button className="text-zinc-500 hover:text-zinc-300 p-0.5 rounded transition-colors ">
            <X size={12} onClick={() => setReplyTo(null)} />
          </button>
        </div>
      )}
      <div
        className={`${replyTo ? "border-t-0 rounded-b-lg " : "rounded-lg onCLick= (("} relative border border-[#2e2e30]  bg-[#1c1c1e] focus-within:border-zinc-500 transitian-all `}
      >
        <textarea
          value={taskComment}
          onChange={(e) => setTaskComment(e.target.value)}
          placeholder={
            replyTo ? `Write a reply ` : `Type a message or use @ to menton`
          }
          className="  w-full bg-transparent p-3 pr-12 text-[13px] text-zinc-200 outline-none border-none focus:ring-0 resize-none min-h-[45px] max-h-[120px] "
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        ></textarea>
        <button
          onClick={handleSend}
          disabled={!taskComment.trim() || addCommentMutation.isPending}
          className="absolute right-2 bottom-2 p-1.5 bg-[#5e6ad2] text-white rounded hover:bg-[#707be4] transition-all disabled:opacity-30 diasbled:bg-zinc-700 "
        >
          <Send size={13} />
        </button>
      </div>
    </div>
  );
};
