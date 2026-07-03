import { ChevronDown, ChevronUp } from "lucide-react";
import { PriorityIcon } from "./PriorityIcon";

export const TaskHeader = ({
  task,
  onToggleSubtaskVisibility,
  showSubtasks,
}) => {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <PriorityIcon priority={task.priority} />
        <span className="text-xs font-mono text-gray-400">
          PRO-{task.id?.slice(0, 6)}
        </span>
      </div>

      <button
        onClick={onToggleSubtaskVisibility}
        className="ml-2 p-1.5 -mr-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition z-10"
      >
        {showSubtasks ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
    </div>
  );
};
