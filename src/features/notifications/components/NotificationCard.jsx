import React from "react";
import { NotificationButton } from "./NotificationButton";

export const NotificationCard = ({
  onClick,
  onAccept,
  onDecline,
  notif,
  isArchived,
}) => {
  if (isArchived) {
    return (
      <div
        key={notif.id}
        className="bg-zinc-950/20 border border-zinc-800/40 rounded-xl p-4 flex gap-2.5 items-start opacity-70 hover:opacity-100 transition-opacity duration-150"
      >
        <span className="text-base shrink-0 text-zinc-600">
          {notif.type === "board_invitation" ? "📥" : "✓"}
        </span>
        <div className="flex flex-col min-w-0">
          <p className="text-xs text-zinc-400 leading-relaxed ">
            {notif.message}
          </p>
          <span className="text-[10px] tezt-zinc-600 mt-1 ">Oxunub</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => notif.type !== "board_invitation" && onClick(notif)}
      className="bg-zinc-950/40 border border-zinc-800/80 rounded-xl p-4 flex flex-col gap-3 shadow-inner group transition-all duration-200"
    >
      <div className="flex gap-2.5 items-start">
        <span className="text-base shrink-0">
          {notif.type === "board_invitation" ? "✉️" : "🎯"}
        </span>
        <div className="flex flex-col min-w-0">
          <p className="text-xs text-zinc-300 leading-relaxed ">
            {notif.message}
          </p>
          <span className="text-[10px] text-zinc-500 mt-1">
            {new Date(notif.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
      {notif.type === "board_invitation" && !notif.is_read && (
        <div className="flex gap-2 pl-6 ">
          <NotificationButton
            onClick={(e) => {
              e.stopPropagation();
              onAccept(notif);
            }}
            variant="primary"
          >
            Qebul et
          </NotificationButton>

          <NotificationButton
            onClick={(e) => {
              e.stopPropagation();
              onDecline(notif);
            }}
            variant="danger"
          >
            Redd et
          </NotificationButton>
        </div>
      )}
    </div>
  );
};

{
  /* <button
            onClick={(e) => {
              e.stopPropagation();
              onAccept();
            }}
            className="bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
          >
           
          </button> */
}

{
  /* <button
            onClick={(e) => {
              e.stopPropagation();
              onDecline();
            }}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer border border-zinc-700/50"
          >
            Redd et
          </button> */
}
