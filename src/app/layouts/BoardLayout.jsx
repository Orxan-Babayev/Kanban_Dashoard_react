import React from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import BoardPage from "../../pages/Board/BoardPage";

export const BoardLayout = () => {
  const { boardId } = useParams();
  return (
    <div className="board-container">
      {/* Board-a məxsus alt naviqasiya (Tablar) */}
      <div className="board-tabs flex gap-4 border-b mb-4">
        <NavLink
          to={`/board/${boardId}/kanban`}
          className={({ isActive }) =>
            isActive ? "border-b-2 border-blue-500 font-bold" : ""
          }
        >
          Kanban
        </NavLink>
        <NavLink
          to={`/board/${boardId}/analytics`}
          className={({ isActive }) =>
            isActive ? "border-b-2 border-blue-500 font-bold" : ""
          }
        >
          Analytics
        </NavLink>
      </div>

      {/* KanbanBoard və ya DashboardPage buraya gələcək */}
      <div className="board-content">
        <Outlet context={{ boardId }} />
      </div>
    </div>
  );
};
