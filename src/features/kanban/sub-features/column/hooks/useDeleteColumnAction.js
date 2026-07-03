import React from "react";
import { useDeleteColumn } from "../../kanban/useColumns";

export const useDeleteColumnAction = (boardId) => {
  const deleteColumn = useDeleteColumn(boardId);

  const handleDelete = (id) => {
    deleteColumn.mutation(id);
  };

  return { handleDelete };
};
