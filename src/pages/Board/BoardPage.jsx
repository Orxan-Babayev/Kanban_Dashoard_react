import React from "react";
import KanbanBoard from "../../widgets/KanbanBoard/KanbanBoard";
import { useParams } from "react-router-dom";

const BoardPage = () => {
  const { boardId } = useParams();
  console.log(boardId);

  if (!boardId) {
    return <div className="p-6">Board tapilmadi</div>;
  }

  return (
    <div>
      <KanbanBoard boardId={boardId} />
    </div>
  );
};

export default BoardPage;
