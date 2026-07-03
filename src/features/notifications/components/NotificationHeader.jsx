import { X } from "lucide-react";
import React from "react";
import { NotificationButton } from "./NotificationButton";

export const NotificationHeader = ({
  unreadCount,
  onClose,
  onClick,
  isPending,
}) => {
  return (
    <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-4 shrink-0">
      <h2 className="text-md font-bold text-white tracking-tight">
        Bildirisler
      </h2>
      <div className="flex items-center gap-3">
        {unreadCount > 0 && (
          <NotificationButton
            onClick={onClick}
            disabled={isPending}
            variant="ghost"
          >
            {isPending ? "Yenilənir..." : "Mark all read"}
          </NotificationButton>
        )}

        <NotificationButton onClick={onClose} variant="exit">
          <X size={16} />
        </NotificationButton>
      </div>
    </div>
  );
};

// <button
//   onClick={onClick}
//   disabled={isPending}
//   className="text-xs text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-50 cursor-pointer"
// >
//   {isPending ? "Yenilənir..." : "Mark all read"}
// </button>

{
  /* <button
          onClick={onClose}
          className="text-zinc-500 hover:text-white cursor-pointer px-1.5 py-0.5 rounded hover:bg-zinc-800 transition-colors"
        >
          <X size={16} />
        </button> */
}
