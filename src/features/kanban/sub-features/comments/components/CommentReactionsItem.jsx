import React from "react";

export const CommentReactionsItem = ({
  comment,
  currentUserId,
  toggleReactionMutation,
}) => {
  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {comment.reactions.map((react, idx) => {
        const isMyReaction = react.users.includes(currentUserId);

        return (
          <button
            key={idx}
            onClick={() =>
              toggleReactionMutation({
                commentId: comment.id,
                emoji: react.emoji,
                currentReaction: comment.reactions,
              })
            }
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[11] border transition-colors ${
              isMyReaction
                ? "bg-[#2c2d42] border-[#5e6ad2] text-[#707be4] "
                : " bg-[#1c1c1e] border-[#2e2e30] text-zinc-400 hover:border-zinc-500 "
            } `}
          >
            <span> {react.emoji} </span>
            <span> {react.count} </span>
          </button>
        );
      })}
    </div>
  );
};
