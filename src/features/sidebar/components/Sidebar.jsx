import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGetUser } from "../../auth";
import { useQuery } from "@tanstack/react-query";
import { useBoards } from "../../board";
import { supabase } from "../../../shared";
import { useLogout } from "../../auth";
import { SidebarItem } from "./SidebarItem";
import { UserMenu } from "./UserMenu";

export const Sidebar = ({ unreadCount, notificationDrawerSlot }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  console.log(navigate, location);

  const { userId, userData } = useGetUser();
  const { data: boards, isLoading, error } = useBoards(userId);
  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) throw new Error(error.message);

      return data;
    },
    enabled: !!userId,
  });

  const logoutMutation = useLogout();

  return (
    <>
      <aside className="w-64 h-screen bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between p-4 text-zinc-400 select-none shrink-0 ">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 px-2 py-1 text-white font-bold text-xl tracking-wide ">
            <span> ⚡</span> Kanban
          </div>
          <nav className="flex flex-col gap-1 ">
            <SidebarItem
              icon={<span>🏠</span>}
              label="Home / Workspaces"
              onClick={() => navigate("/home")}
              isActive={location.pathname === "/home"}
            />

            <SidebarItem
              onClick={() => setIsDrawerOpen(true)}
              isActive={isDrawerOpen}
              icon={<span>🔔</span>}
              label="Notifications"
              badge={
                isLoading ? (
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                ) : (
                  unreadCount > 0 && (
                    <span className="bg-blue-600/20 text-blue-400 text-xs px-2 py-0.5 rounded-full font-bold">
                      {unreadCount}
                    </span>
                  )
                )
              }
            />
          </nav>
          <hr className="border-zinc-800 my-1" />
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold tracking-wider text-zinc-500 uppercase px-3">
              My Boards
            </div>
            <div className="flex flex-col gap-1 max-h-[40vh] overflow-y-auto pr-1 custom-scrollbar">
              {boards?.length === 0 ? (
                <div className="text-xs text-zinc-600 px-3 py-2 italic">
                  Hələ heç bir board yoxdur.
                </div>
              ) : (
                boards?.map((board) => (
                  <SidebarItem
                    icon={<span>📁</span>}
                    key={board.id}
                    label={board.title}
                    isActive={location.pathname.includes(`/board/${board.id}`)}
                    onClick={() => navigate(`/board/${board.id}`)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-zinc-800 pt-4">
          <UserMenu
            avatarUrl={user?.avatar_url}
            email={user?.email ?? ""}
            fullName={user?.full_name ?? "User"}
            onClick={() => logoutMutation.mutate()}
            isPending={logoutMutation.isPending}
          />
        </div>
      </aside>

      {React.isValidElement(notificationDrawerSlot) &&
        React.cloneElement(notificationDrawerSlot, {
          isOpen: isDrawerOpen,
          onCLose: () => setIsDrawerOpen(false),
        })}
    </>
  );
};

// const isActive = (path) => location.pathname === path;
// const isBoardActive = (boardId) =>
//   location.pathname.includes(`/board/${boardId}`);

/* <button
              onClick={() => navigate("/home")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive("/home") ? "bg-zinc-800 text-white font-semibold " : "hover:bg-zinc-800/50 hover:text-zinc-200"} `}
            >
              <span>🏠</span> Home / Workspaces
            </button> */

/* <button
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-zinc-800/50 hover:text-zinc-200 w-full text-left"
            >
              <div className="flex items-center gap-3">
                <span>🔔</span> Notifications
              </div>

              {isLoading ? (
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              ) : ( */

/* Yüklənmə bitəndə və yalnız unreadCount 0-dan böyükdürsə rəqəmi
            göstər */

/* unreadCount > 0 && (
                  <span className="bg-blue-600/20 text-blue-400 text-xs px-2 py-0.5 rounded-full font-bold">
                    {unreadCount}
                  </span>
                )
              )}
            </button> */

// <button
//   onClick={() => navigate(`/board/${board.id}`)}
//   key={board.id}
//   className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-all furation-200 ${isBoardActive(board.id) ? "bg-blue-600/10 text-blue-400 font-medium border-l-2 border-blue-500 rounded-l-none pl-2" : "hover:bg-zinc-800/40 hover:text-zinc-200"} `}
// >
//   <span>📁</span>
//   <span className="turncate">{board.title}</span>
// </button>

{
  /* <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white font-medium text-sm overflow-hidden ">
                {user?.avatar_url ? (
                  <img
                    src={user?.avatar_url}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user?.email?.charAt(0).toUpperCase() || "U"
                )}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium text-zinc-200 truncate">
                  {user?.full_name ?? "User"}{" "}
                </span>
                <span className="text-xs text-zinc-500 truncate">
                  {user?.email}
                </span>
              </div>
            </div>
            <button
              disabled={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
              className="p-1.5 rounded-md hover:bg-zinc-800 hover:text-red-400 transition-colors duration-200"
            >
              <LogOut size={16} />
            </button>
          </div> */
}
