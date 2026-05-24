import React, { useEffect, useRef, useState } from "react";
import {
  useAddComment,
  useComments,
  useDeleteComment,
  useToggleComment,
  useUser,
} from "../../features/kanban/useComments";
import { MessageSquare, Reply, Send, Smile, Trash2, X } from "lucide-react";

function Comment({ isOpen, taskId, onClose }) {
  const { data: comments = [], isLoading, isError } = useComments(taskId);
  const [taskComment, setTaskComment] = useState("");

  const addCommentMutation = useAddComment(taskId);
  const [replyTo, setReplyTo] = useState(null);
  const deleteCommentMutation = useDeleteComment(taskId);
  // const [currentUserId, setCurrentUserId] = useState(null);
  const scrollRef = useRef(null);
  const {
    data: user = [],
    isLoading: userLoading,
    isError: userError,
  } = useUser();
  const toggleReactionMutation = useToggleComment(taskId);

  const currentUserId = user.id;

  console.log(comments);

  //   useEffect(() => {
  //   supabase.auth.getUser().then(({ data }) => {
  //     if (data?.user) setCurrentUserId(data.user.id);
  //   });
  // }, []);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, comments]);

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

  const handleDelete = (commentId) => {
    deleteCommentMutation.mutate({ id: commentId });
    console.log({ id: commentId });
  };

  if (!isOpen) return;

  return (
    <div className="fixed inset-0 bg-[#0c0c0c]/60 backdrop:blur-[4px] z-[100] flex items-center justify-center p-4 ">
      <div className="bg-[#151516] w-full max-w-[550px] h-[500px] rounded-xl border border-[#2e2e30] shadow-2xl flex flex-col overflow-hidden text-[#eee] ">
        <div className="h-12 px-4 border-b border-[#2e2e30] flex justify-between items-center bg-[#1c1c1c]  ">
          <div className="flex items-center gap-2 text-[13px] text-zinc-400 font-medium ">
            <MessageSquare size={14} />
            <span>Discussion - PRO-{taskId.slice(0, 6)} </span>
          </div>
          <button className="p-1.5 hover:bg-[#2e2e30] rounded transition-colors text-zinc-400  ">
            <X size={16} onClick={onClose} />
          </button>
        </div>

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
              No comments yet. Start the conversation.Backend tərəfi bitdi, test
              edə bilərsiniz.
            </div>
          ) : (
            comments.map((comment) => (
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
                      {new Date(comment.created_at).toLocaleTimeString(
                        "az-AZ",
                        { hour: "2-digit", minute: "2-digit" },
                      )}
                    </span>
                  </div>
                  <p
                    className={` ${comment.parent_id !== null ? "text-[12px]" : " text-[13px]"} text-zinc-300 mt-0.5 leading-relaxed break-words `}
                  >
                    {comment.text}
                  </p>
                  {comment.reactions?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {comment.reactions.map((react, idx) => {
                        const isMyReaction =
                          react.users.includes(currentUserId);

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
                  )}
                </div>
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
              </div>
            ))
          )}
        </div>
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
      </div>
    </div>
  );
}

export default Comment;
