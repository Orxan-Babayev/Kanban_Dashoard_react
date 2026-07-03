import { TaskDetailHeader } from "./TaskDetailHeader";
import { AttachmentSection } from "./AttachmentSection";

export function TaskDetailModal({ task, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in "
      onClick={onClose}
    >
      <div
        className="bg-[rgb(21,21,22)] border border-[#2e2e30] rounded-xl p-6 max-w-2xl w-full text-zinc-200 shadow-2xl relative max-h-[90vh] overflow-y-auto "
        onClick={(e) => e.stopPropagation()}
      >
        <TaskDetailHeader task={task} onClose={onClose} />

        <AttachmentSection task={task} />
      </div>
    </div>
  );
}
