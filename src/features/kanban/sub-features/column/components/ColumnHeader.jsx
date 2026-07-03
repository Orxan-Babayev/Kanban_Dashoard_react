import React from "react";
import { useState } from "react";
import { useDeleteColumn, useUpdateColumn } from "../hooks/useColumns";

export const ColumnHeader = ({ boardId, title, tasks, onAddTask, id }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const updateColumnMutation = useUpdateColumn(boardId);
  const deleteColumnMutation = useDeleteColumn(boardId);

  const handleUpdate = () => {
    if (!editedTitle) return;
    const updates = {
      columnId: id,
      title: editedTitle,
    };
    setEditedTitle("");
    setIsEditing(false);
    updateColumnMutation.mutate(updates);
  };

  const handleDeleteColumn = () => {
    deleteColumnMutation.mutate(id);
  };
  return (
    <div className="flex items-center justify-between mb-5 px-1">
      <div className="flex items-center gap-3">
        {isEditing ? (
          <input
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleUpdate()}
            type="text"
            className="w-[160px] bg-transparent font-semibold text-sm focus:outline-none border-b-2 border-blue-500 px-1 "
          />
        ) : (
          <span className="font-semibold text-gray-800 capitalize">
            {title}
          </span>
        )}

        <div className="flex items-center gap-1 ">
          <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2.5 py-0.5 rounded-full">
            {tasks.length}
          </span>{" "}
          <button
            onClick={() => setIsEditing((perv) => !perv)}
            title="Edit Column"
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-blue-600 transition"
          >
            <Pencil size={18} />
          </button>
          <button
            title="Delete Column"
            onClick={() => handleDeleteColumn()}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600 transition "
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <button
        className="text-gray-400 hover:text-blue-600"
        onClick={() => onAddTask(id)}
      >
        +
      </button>
    </div>
  );
};
