import { Plus, X } from "lucide-react";
import React, { useState } from "react";
import { useColumns, useCreateColumn } from "../../features/kanban/useColumns";

function AddNewColumn({ boardId }) {
  const [isAdding, setIsAdding] = useState(false);
  const [isTitle, setIsTitle] = useState("");
  const createColumnMutation = useCreateColumn(boardId);
  const { data: columns, isLoading } = useColumns(boardId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isTitle) return;
    const position =
      columns.map((column) => column.board_id === boardId).length + 1;

    const newColumn = {
      title: isTitle,
      board_id: boardId,
      position: position,
    };

    createColumnMutation.mutate(newColumn);
    setIsTitle("");
    setIsAdding(false);
  };

  const handleRemove = () => {
    setIsTitle("");
    setIsAdding(false);
  };

  if (!isAdding)
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="min-w-[280px] h-fit bg-white/70 hover:bg-white border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all group mt-12 "
      >
        <div className="w-12 h-12 rounded-2xl bg-gray-100 group-hover:bg-blue-100 flex items-center justify-center transition ">
          <Plus className="w-6 h-6 text-gray-500 group-hover:text-blue-600" />
        </div>
        <div className="text-center">
          <p className="font-medium text-gray-800">Add New Column</p>
          <p className="text-sm text-gray-500">Create a new list</p>
        </div>
      </button>
    );

  return (
    <div className="min-w-[280px] bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mt-12  ">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={isTitle}
          onChange={(e) => setIsTitle(e.target.value)}
          placeholder="Enter column title"
          className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500  text-sm  "
        />
        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition"
          >
            Add Column
          </button>
          <button
            type="button"
            onClick={handleRemove}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition "
          >
            <X size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddNewColumn;
