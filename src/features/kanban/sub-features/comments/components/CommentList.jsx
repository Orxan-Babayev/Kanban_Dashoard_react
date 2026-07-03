import React, { useEffect, useRef } from "react";
import { CommentItem } from "./CommentItem";
import { useComments } from "../hooks/useComments";

export const CommentList = ({ isOpen, taskId, setReplyTo }) => {
  const scrollRef = useRef(null);
  const { data: comments = [], isLoading, isError } = useComments(taskId);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, comments]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto  space-y-4 p-4 custom-scrollbar bg-[#151516] "
    >
      {isLoading ? (
        <div className="text-xs text-zinc-500 text-center py-8">
          Loading discussion...
        </div>
      ) : comments.length === 0 ? (
        <div className="text-xs text-zinc-600 text-center py-12 italic">
          No comments yet. Start the conversation.Backend tərəfi bitdi, test edə
          bilərsiniz.
        </div>
      ) : (
        comments.map((comment) => (
          <CommentItem
            comment={comment}
            taskId={taskId}
            setReplyTo={setReplyTo}
          />
        ))
      )}
    </div>
  );
};
