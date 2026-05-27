// src/widgets/kanban/Column.jsx
import TaskCard from "./TaskCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core"; // Bunu əlavə edin
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  useDeleteColumn,
  useUpdateColumn,
} from "../../features/kanban/useColumns";

const Column = ({
  id,
  title,
  tasks,
  onAddTask,
  onEditTask,
  boardId,
  onOpenComment,
  onOpenTaskDetail,
}) => {
  const { setNodeRef } = useDroppable({ id }); // Bu hook-u çağırın

  const [isEditing, setIsEditing] = useState(false);
  const [isTitle, setIsTitle] = useState("");
  const updateColumnMutation = useUpdateColumn(boardId);
  const deleteColumnMutation = useDeleteColumn(boardId);

  const handleUpdate = () => {
    if (!isTitle) return;
    const updates = {
      columnId: id,
      title: isTitle,
    };
    console.log(updates);
    setIsTitle("");
    setIsEditing(false);
    updateColumnMutation.mutate(updates);
  };

  const handleDeleteColumn = () => {
    deleteColumnMutation.mutate(id);
  };

  return (
    <div
      ref={setNodeRef} // Ref-i mütləq bura bağlayın
      className="flex flex-col w-80 bg-[#f8f9fa] rounded-2xl border border-gray-200 p-4 min-h-[600px] flex-shrink-0"
    >
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-3">
          {isEditing ? (
            <input
              value={isTitle}
              onChange={(e) => setIsTitle(e.target.value)}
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
      <SortableContext
        id={id}
        items={tasks.map((t) => t.id)} // Массив всех ID в этой колонке
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              assignee={task.assignee}
              onEdit={onEditTask}
              onOpenComment={onOpenComment}
              onOpenTaskDetail={onOpenTaskDetail}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default Column;
