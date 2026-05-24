import React, { useState } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import BoardPage from "../../pages/Board/BoardPage";
import { Settings } from "lucide-react";
import SettingModal from "../../widgets/KanbanBoard/SettingModal";

export const BoardLayout = () => {
  const { boardId } = useParams();
  const [settingModal, setSettingModal] = useState(false);
  return (
    <div className="board-container">
      {/* Board-a məxsus alt naviqasiya (Tablar) */}
      <div className="board-tabs flex justify-between border-b mb-4">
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
        <div>
          <Settings onClick={() => setSettingModal(true)} />
        </div>
      </div>

      <SettingModal
        isOpen={settingModal}
        onClose={() => setSettingModal(false)}
        boardId={boardId}
      />

      {/* KanbanBoard və ya DashboardPage buraya gələcək */}
      <div className="board-content">
        <Outlet context={{ boardId }} />
      </div>
    </div>
  );
};
