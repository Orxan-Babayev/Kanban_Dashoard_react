import React from "react";

export const NotificationTabs = ({ unreadCount, setActiveTab, activeTab }) => {
  return (
    <div className="flex border-b border-zinc-800/40 pb-3 mb-4 gap-4 shrink-0 text-sm">
      <button
        onClick={() => setActiveTab("unread")}
        className={`pb-1 transition-all relative cursor-pointer ${activeTab === "unread" ? "font-semibold text-blue-400 border-b-2 border-blue-500" : "font-medium text-zinc-500 hover:text-zinc-300"}`}
      >
        Aktiv
        {unreadCount > 0 && (
          <span className="ml-1.5 bg-blue-500/10 text-blue-400 text-[10px] px-1.5 py-0.5 rounded-full font-bold ">
            {unreadCount}
          </span>
        )}
      </button>
      <button
        onClick={() => setActiveTab("archived")}
        className={`pb-1 transition-all relative cursor-pointer ${activeTab === "archived" ? "font-semibold text-blue-400 border-b-2 border-blue-500" : "font-medium text-zinc-500 hover:text-zinc-300"}`}
      >
        Arxiv
      </button>
    </div>
  );
};
