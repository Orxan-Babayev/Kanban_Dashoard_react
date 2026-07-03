import React, { useState } from "react";

import { CommentHeader } from "./CommentHeader";
import { CommentList } from "./CommentList";
import { CommentInput } from "./CommentInput";

function Comment({ isOpen, taskId, onClose }) {
  const [replyTo, setReplyTo] = useState(null);

  if (!isOpen) return;

  return (
    <div className="fixed inset-0 bg-[#0c0c0c]/60 backdrop:blur-[4px] z-[100] flex items-center justify-center p-4 ">
      <div className="bg-[#151516] w-full max-w-[550px] h-[500px] rounded-xl border border-[#2e2e30] shadow-2xl flex flex-col overflow-hidden text-[#eee] ">
        {/* Comment header  */}
        <CommentHeader onClose={onClose} taskId={taskId} />
        <CommentList isOpen={isOpen} taskId={taskId} setReplyTo={setReplyTo} />
        <CommentInput
          replyTo={replyTo}
          setReplyTo={setReplyTo}
          taskId={taskId}
        />
      </div>
    </div>
  );
}

export default Comment;
