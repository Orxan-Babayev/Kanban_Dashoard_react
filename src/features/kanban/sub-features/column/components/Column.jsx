import TaskCard from "../../../components/TaskCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core"; // Bunu əlavə edin
import { Pencil, Trash2 } from "lucide-react";
import { ColumnHeader } from "./ColumnHeader";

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

  return (
    <div
      ref={setNodeRef} // Ref-i mütləq bura bağlayın
      className="flex flex-col w-80 bg-[#f8f9fa] rounded-2xl border border-gray-200 p-4 min-h-[600px] flex-shrink-0"
    >
      <ColumnHeader
        title={title}
        task={tasks}
        boardId={boardId}
        onAddTask={onAddTask}
        id={id}
      />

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
