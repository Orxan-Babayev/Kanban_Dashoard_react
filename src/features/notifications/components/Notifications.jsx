import { useNotifications } from "../hooks/useNotifications";
import { ArrowBigDown, CircuitBoard, Loader2, X } from "lucide-react";
import { supabase } from "../../../shared";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { NotificationHeader } from "./NotificationHeader";
import { NotificationTabs } from "./NotificationTabs";
import { NotificationCard } from "./NotificationCard";
import { NotificationButton } from "./NotificationButton";

export default function Notifications({ isOpen, onClose }) {
  const {
    unreadNotifications,
    archivedNotifications,
    archivedNotificationsLoading,
    markAllAsRead,
    isMarkAllPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    unreadCount,
    markAsRead,
    isPending,
    isLoading,
  } = useNotifications();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("unread");

  const handleAcceptInvitation = async (notification) => {
    const { error: memberError } = await supabase.from("board_members").insert({
      user_id: notification.user_id,
      board_id: notification.link_url,
    });

    if (!memberError) {
      markAsRead(notification.id);
      toast("Tebrikler , Layiheye qosulduz ");
      navigate(`/board/${notification.link_url}`);
    }
  };

  const handleRowClick = (notification) => {
    markAsRead(notification.id);

    if (notification.type === "task_assignment") {
      navigate(`/board/${notification.link_url}`);
    }

    if (notification.type === "board_remove") {
      navigate(notification.link_url);
    }

    if (notification.type === "board_role") {
      navigate(`/board/${notification.link_url}`);
    }
  };

  if (!isOpen) return;

  return (
    <div
      // onClick={onClose}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 animate-fade-in"
    >
      <div className="fixed top-0 right-0 bottom-0 w-96 bg-zinc-900 border-l border-zinc-800 z-50  p-5 flex flex-col justify-between shadow-2xl animate-slide-in">
        <div className="flex flex-col justify-between overflow-hidden">
          <NotificationHeader
            unreadCount={unreadCount}
            onClick={() => markAllAsRead()}
            isPending={isMarkAllPending}
            onClose={onClose}
          />
          <NotificationTabs
            unreadCount={unreadCount}
            setActiveTab={setActiveTab}
            activeTab={activeTab}
          />
          <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3 ">
            {activeTab === "unread" &&
              (unreadCount === 0 ? (
                <div className="text-center text-xs text-zinc-500 py-8 italic">
                  Yeni bildirişiniz yoxdur.
                </div>
              ) : (
                unreadNotifications?.map((notif) => (
                  <NotificationCard
                    key={notif.id}
                    onClick={handleRowClick}
                    onAccept={handleAcceptInvitation}
                    onDecline={handleRowClick}
                    notif={notif}
                    isArchived={false}
                  />
                ))
              ))}
            {activeTab === "archived" &&
              (archivedNotifications.length === 0 ? (
                <div className="text-center text-xs text-zinc-500 py-8 italic">
                  Arxiv boşdur.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {archivedNotifications?.map((notif) => (
                    <NotificationCard
                      key={notif.id}
                      isArchived={true}
                      notif={notif}
                    />
                  ))}
                  {hasNextPage && (
                    <NotificationButton
                      onClick={() => fetchNextPage()}
                      disabled={isFetchingNextPage}
                      variant="secondary"
                    >
                      {isFetchingNextPage ? "Loading" : "Load More"}
                    </NotificationButton>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
// <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-4 shrink-0">
//           <h2 className="text-md font-bold text-white tracking-tight">
//             Bildirisler
//           </h2>
//           <div className="flex items-center gap-3">
//             {unreadCount > 0 && (
//               <button
//                 onClick={() => markAllAsRead()}
//                 disabled={isMarkAllPending}
//                 className="text-xs text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-50 cursor-pointer"
//               >
//                 {isMarkAllPending ? "Yenilənir..." : "Mark all read"}
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className="text-zinc-500 hover:text-white cursor-pointer px-1.5 py-0.5 rounded hover:bg-zinc-800 transition-colors"
//             >
//               <X size={16} />
//             </button>
//           </div>
//         </div>

{
  /* <div className="flex border-b border-zinc-800/40 pb-3 mb-4 gap-4 shrink-0 text-sm">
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
          </div> */
}

// <div
//   key={notif.id}
//   onClick={() =>
//     notif.type !== "board_invitation" && handleRowClick(notif)
//   }
//   className="bg-zinc-950/40 border border-zinc-800/80 rounded-xl p-4 flex flex-col gap-3 shadow-inner group transition-all duration-200"
// >
//   <div className="flex gap-2.5 items-start">
//     <span className="text-base shrink-0">
//       {notif.type === "board_invitation" ? "✉️" : "🎯"}
//     </span>
//     <div className="flex flex-col min-w-0">
//       <p className="text-xs text-zinc-300 leading-relaxed ">
//         {notif.message}
//       </p>
//       <span className="text-[10px] text-zinc-500 mt-1">
//         {new Date(notif.created_at).toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         })}
//       </span>
//     </div>
//   </div>
//   {notif.type === "board_invitation" && !notif.is_read && (
//     <div className="flex gap-2 pl-6 ">
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           handleAcceptInvitation(notif);
//         }}
//         className="bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm"
//       >
//         Qebul et
//       </button>
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           handleRowClick(notif);
//         }}
//         className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer border border-zinc-700/50"
//       >
//         Redd et
//       </button>
//     </div>
//   )}
// </div>

// <button
//                     onClick={() => fetchNextPage()}
//                     disabled={isFetchingNextPage}
//                     className="mt-2 w-full py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/40 texts-xs text-zinc-400 hover:text-zinc-200 font-medium rounded-lg transition-all disabled:opacity-50 cursor-pointer "
//                   >
//                     {isFetchingNextPage ? "Loading" : "Load More"}
//                   </button>
