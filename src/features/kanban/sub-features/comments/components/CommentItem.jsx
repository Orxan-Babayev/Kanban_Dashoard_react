import React from "react";
import { CommentReactionsItem } from "./CommentReactionsItem";
import { CommentActions } from "./CommentActions";
import { useToggleComment, useUser } from "../hooks/useComments";

export const CommentItem = ({ comment, taskId, setReplyTo }) => {
  const {
    data: user = [],
    isLoading: userLoading,
    isError: userError,
  } = useUser();

  const currentUserId = user.id;

  //   useEffect(() => {
  //   supabase.auth.getUser().then(({ data }) => {
  //     if (data?.user) setCurrentUserId(data.user.id);
  //   });
  // }, []);

  const toggleReactionMutation = useToggleComment(taskId);

  return (
    <div
      key={comment.id}
      className={` ${comment.parent_id !== null ? "ml-8 border-l-2 border-[#2e2e30] pl-3 bg-[#151516]/50 " : ""} relative group flex flex-1 gap-3 group `}
    >
      <div className="h-7 w-7 rounded bg-zinc-800 border border-[#2e2e30] flex shrink-0 items-center justify-center text-[10px] font-bold text-zinc-300 ">
        {comment.profiles.full_name.substring(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={` ${comment.parent_id !== null ? "text-[12px] " : "text-[13px]"}  font-semibold text-zinc-200 `}
          >
            {comment.profiles.full_name}
          </span>
          <span className="text-[10px] text-zinc-500 ">
            {new Date(comment.created_at).toLocaleTimeString("az-AZ", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
        <p
          className={` ${comment.parent_id !== null ? "text-[12px]" : " text-[13px]"} text-zinc-300 mt-0.5 leading-relaxed break-words `}
        >
          {comment.text}
        </p>
        {comment.reactions?.length > 0 && (
          <CommentReactionsItem
            comment={comment}
            currentUserId={currentUserId}
            toggleReactionMutation={toggleReactionMutation}
          />
        )}
      </div>
      <CommentActions
        currentUserId={currentUserId}
        comment={comment}
        toggleReactionMutation={toggleReactionMutation}
        taskId={taskId}
        setReplyTo={setReplyTo}
      />
    </div>
  );
};
