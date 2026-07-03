import React, { useState } from "react";
import { useUpdateColumn } from "../../kanban/useColumns";

export const useColumnEdit = (boardId, columnId) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");

  const updateColumn = useUpdateColumn(boardId);

  const handleUpdate = () => {
    if (!title) return;
    updateColumn.mutate({
      columnId,
      title,
    });

    setTitle("");
    setIsEditing(false);
  };

  return {
    isEditing,
    setIsEditing,
    title,
    setTitle,
    handleUpdate,
  };
};
