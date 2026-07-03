import { useState } from "react";
import { TaskMeta } from "./TaskMeta";
import { TaskHeader } from "./TaskHeader";
import { SubtaskSection } from "./SubtaskSection";
import { TaskTitle } from "./TaskTitle";
import { useTaskDnD } from "../hooks/useTaskDnD";

const TaskCard = ({
  task,
  assignee,
  onEdit,
  onOpenComment,
  onOpenTaskDetail,
}) => {
  const [showSubtasks, setShowSubtasks] = useState(false);
  const { setNodeRef, attributes, listeners, style } = useTaskDnD(task.id);

  const toggleSubtaskVisibility = (e) => {
    e.stopPropagation(); // Drag hadisəsini dayandırır
    e.preventDefault(); // Əlavə təhlükəsizlik
    setShowSubtasks((prev) => !prev);
  };

  return (
    <div
      onClick={() => onOpenTaskDetail(task)}
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all cursor-grab active:cursor-grabbing group"
    >
      {/* Priority + ID */}
      <TaskHeader
        task={task}
        onToggleSubtaskVisibility={toggleSubtaskVisibility}
        showSubtasks={showSubtasks}
      />

      <button
        onClick={(e) => {
          e.stopPropagation();
          onEdit(task);
        }}
        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition"
      >
        Edit
      </button>

      {/* Task Title */}
      <TaskTitle task={task} />

      {/* Metadata */}
      <TaskMeta task={task} assignee={assignee} onOpenComment={onOpenComment} />

      {/* Subtasks Section */}
      <SubtaskSection task={task} showSubtasks={showSubtasks} />
    </div>
  );
};

export default TaskCard;
