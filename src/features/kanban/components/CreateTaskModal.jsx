import { CreateTaskHeader } from "./CreateTaskHeader";
import { CreateTaskForm } from "./CreateTaskForm";

const CreateTaskModal = ({ isOpen, onClose, columnId, boardId }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <CreateTaskHeader onClose={onClose} />

        {/* Form */}
        <CreateTaskForm
          onClose={onClose}
          columnId={columnId}
          boardId={boardId}
        />
      </div>
    </div>
  );
};

export default CreateTaskModal;
