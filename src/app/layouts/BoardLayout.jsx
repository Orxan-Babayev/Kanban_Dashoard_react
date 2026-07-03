import React, { useState } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import BoardPage from "../../pages/Board/BoardPage";
import { Settings } from "lucide-react";
import { SettingModal, useBoard } from "../../features/board";
import { InviteModal, useBoardMember } from "../../features/board";
import { BoardHeader } from "../../features/board";

export const BoardLayout = () => {
  const { boardId } = useParams();
  const [settingModal, setSettingModal] = useState(false);
  const {
    data: members = [],
    isLoading: isMemberLoading,
    error: memberError,
  } = useBoardMember(boardId);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const {
    data: board = {},
    isLoading: isBoardLoading,
    error: boardError,
  } = useBoard(boardId);

  return (
    <div className="board-container">
      <BoardHeader
        boardId={boardId}
        board={board}
        isBoardLoading={isBoardLoading}
        members={members}
        isLoading={isMemberLoading}
        onClickInvite={() => setIsInviteModalOpen(true)}
      />
      {/* Board-a məxsus alt naviqasiya (Tablar) */}
      <div className="board-tabs flex justify-between mb-6 px-6">
        <div className=" flex gap-6  ">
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

      <InviteModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        boardId={boardId}
      />

      {/* KanbanBoard və ya DashboardPage buraya gələcək */}
      <div className="board-content">
        <Outlet
          context={{
            boardId,
            members,
            board,
            isBoardLoading,
            isMemberLoading,
          }}
        />
      </div>
    </div>
  );
};
