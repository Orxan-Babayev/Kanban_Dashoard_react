import { useSubtasks } from "../hooks/useSubtasks";

export const SubtaskSection = ({ task, showSubtasks }) => {
  const {
    handleToggleSubtask,
    handleAddSubtask,
    newSubtaskTitle,
    setNewSubtaskTitle,
  } = useSubtasks(task);

  if (!showSubtasks) return;

  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="mt-4 pt-4 border-t border-gray-100"
    >
      <div className="text-xs font-medium text-gray-500 mb-2">Sub-tasks</div>

      {task.subtasks?.length > 0 && (
        <div className="space-y-2 mb-4">
          {task.subtasks.map((subtask) => (
            <div key={subtask.id} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={subtask.is_completed}
                onChange={(e) => {
                  e.stopPropagation();
                  handleToggleSubtask(subtask.id, subtask.is_completed);
                }}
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
  );
};
