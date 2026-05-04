// src/widgets/kanban/Column.jsx
import TaskCard from "./TaskCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core"; // Bunu əlavə edin

const Column = ({ id, title, tasks, onAddTask, onEditTask }) => {
  const { setNodeRef } = useDroppable({ id }); // Bu hook-u çağırın
  return (
    <div
      ref={setNodeRef} // Ref-i mütləq bura bağlayın
      className="flex flex-col w-80 bg-[#f8f9fa] rounded-2xl border border-gray-200 p-4 min-h-[600px] flex-shrink-0"
    >
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-gray-800 capitalize">
            {title}
          </span>
          <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2.5 py-0.5 rounded-full">
            {tasks.length}
          </span>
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
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default Column;
