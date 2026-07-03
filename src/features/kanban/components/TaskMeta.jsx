import { CheckSquare, Clock, MessageSquare } from "lucide-react";
import { useComments } from "../sub-features/comments/hooks/useComments";
import { subtaskModel } from "../hooks/taskModel";

export const TaskMeta = ({ task, assignee, onOpenComment }) => {
  const { data: comments, isloading } = useComments(task.id);

  const isOverdue = subtaskModel.isOverdue
    ? subtaskModel.isOverdue(task)
    : task.due_date &&
      new Date(task.due_date) < new Date() &&
      task.status !== "done";

  const progress = subtaskModel.calculateProgress(task.subtasks || []);
  const completedCount = subtaskModel.getCompletedCount(task.subtasks || []);

  return (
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
  );
};
