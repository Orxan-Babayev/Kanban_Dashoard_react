import React from "react";
import { useDeleteComment } from "../hooks/useComments";

export const CommentActions = ({
  currentUserId,
  comment,
  toggleReactionMutation,
  taskId,
  setReplyTo,
}) => {
  const deleteCommentMutation = useDeleteComment(taskId);

  const handleDelete = (commentId) => {
    deleteCommentMutation.mutate({ id: commentId });
    console.log({ id: commentId });
  };
  return (
    <div className=" absolute right-2 top-2 opacity-0 group-hover:opacity-100 flex items-center gap-1 bg-[#151516] border border-[#2e2e30] rounded-md p-0.5 shadow-md transition-all ">
      <button
        onClick={() =>
          toggleReactionMutation.mutate({
            commentId: comment.id,
            emoji: "👍",
            currentReactions: comment.reactions,
          })
        }
        className="p-1 hover:bg-[#2e2e30] rounded text-zinc-400 hover:text-zinc-200 "
      >
        <Smile size={13} />
      </button>
      <button
        onClick={() => setReplyTo(comment)}
        className="p-1 hover:bg-[#2e2e30] rounded text-zinc-400 hover:text-zinc-200 "
      >
        <Reply size={13} />
      </button>
      {comment.user_id === currentUserId && (
        <button
          onClick={() => handleDelete(comment.id)}
          className="p-1 hover:bg-[#2e2e30] rounded text-zinc-400 hover:text-zinc-200 "
        >
          <Trash2 size={13} />
        </button>
      )}
    </div>
  );
};
