// src/widgets/kanban/TaskCard.jsx
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Clock,
  CheckSquare,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";
import { subtaskModel } from "../../entities/task/taskModel";
import { useToggleSubtask } from "../../features/kanban/useToggleSubtask";
import { useAddSubtask } from "../../features/kanban/useAddSubtask";
import Comments from "./Comments";
import { useComments } from "../../features/kanban/useComments";

const TaskCard = ({
  task,
  assignee,
  onEdit,
  onOpenComment,
  onOpenTaskDetail,
}) => {
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const toggleSubtask = useToggleSubtask();
  const addSubtask = useAddSubtask();
  const { data: comments, isloading } = useComments(task.id);
  console.log(comments);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };
  console.log(style);

  const toggleSubtaskVisibility = (e) => {
    e.stopPropagation(); // Drag hadisəsini dayandırır
    e.preventDefault(); // Əlavə təhlükəsizlik
    setShowSubtasks((prev) => !prev);
  };

  const isOverdue = subtaskModel.isOverdue
    ? subtaskModel.isOverdue(task)
    : task.due_date &&
      new Date(task.due_date) < new Date() &&
      task.status !== "done";

  const progress = subtaskModel.calculateProgress(task.subtasks || []);
  const completedCount = subtaskModel.getCompletedCount(task.subtasks || []);

  const handleToggleSubtask = (e, subtaskId, currentValue) => {
    e.stopPropagation(); // Kartın sürütlənməsinə mane olur
    toggleSubtask.mutate({
      subtaskId,
      currentValue,
      taskId: task.id,
    });
    console.log(subtaskId, currentValue, task.id);
  };

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;

    addSubtask.mutate({
      taskId: task.id,
      title: newSubtaskTitle.trim(),
    });

    setNewSubtaskTitle("");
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
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <PriorityIcon priority={task.priority} />
          <span className="text-xs font-mono text-gray-400">
            PRO-{task.id?.slice(0, 6)}
          </span>
        </div>

        <button
          onClick={toggleSubtaskVisibility}
          className="ml-2 p-1.5 -mr-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition z-10"
        >
          {showSubtasks ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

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
      <h4 className="font-medium text-gray-900 leading-snug mb-4 pr-6">
        {task.title}
      </h4>

      {/* Metadata */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs">
          {task.due_date && (
            <div
              className={`flex items-center gap-1.5 ${isOverdue ? "text-red-600" : "text-gray-500"}`}
            >
              <Clock size={14} />
              <span>
                {new Date(task.due_date).toLocaleDateString("az-AZ", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          )}

          {task.subtasks?.length > 0 && (
            <div className="flex items-center gap-1.5 text-gray-500">
              <CheckSquare size={14} />
              <span>
                {completedCount}/{task.subtasks.length}
              </span>
              <span className="text-[10px]">({progress}%)</span>
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();

              onOpenComment(task.id);
            }}
            className="flex items-center gap-1.5 text-gray-400 hover:text-blue-600 transition-colors relative z-100"
            title="Comments"
          >
            <MessageSquare size={14} />
            <span> {comments?.length || 0} </span>
          </button>
        </div>

        {/* Assignee */}
        {assignee && (
          <div className="relative">
            {assignee.avatar_url ? (
              <img
                src={assignee.avatar_url}
                alt={assignee.full_name}
                className="w-7 h-7 rounded-full border-2 border-white ring-1 ring-gray-200"
                title={assignee.full_name}
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-bold border-2 border-white">
                {assignee.full_name?.substring(0, 2).toUpperCase()}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Subtasks Section */}
      {showSubtasks && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="mt-4 pt-4 border-t border-gray-100"
        >
          <div className="text-xs font-medium text-gray-500 mb-2">
            Sub-tasks
          </div>

          {task.subtasks?.length > 0 && (
            <div className="space-y-2 mb-4">
              {task.subtasks.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={subtask.is_completed}
                    onChange={(e) =>
                      handleToggleSubtask(e, subtask.id, subtask.is_completed)
                    }
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                  />
                  <span
                    className={`text-sm ${subtask.is_completed ? "line-through text-gray-400" : "text-gray-700"}`}
                  >
                    {subtask.title}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Add new subtask */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newSubtaskTitle}
              onChange={(e) => setNewSubtaskTitle(e.target.value)}
              placeholder="New sub-task..."
              onKeyDown={(e) => e.key === "Enter" && handleAddSubtask()}
              className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-400"
            />
            <button
              onClick={handleAddSubtask}
              className="px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              +
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Priority Icon Component
const PriorityIcon = ({ priority }) => {
  const colors = {
    urgent: "text-red-500",
    high: "text-orange-500",
    medium: "text-blue-600",
    low: "text-gray-400",
  };
  return (
    <AlertCircle size={16} className={colors[priority] || "text-gray-300"} />
  );
};

export default TaskCard;
