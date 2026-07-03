import { EditTaskForm } from "./EditTaskForm";
import { EditTaskHeader } from "./EditTaskHeader";

const EditTaskModal = ({ isOpen, onClose, task }) => {
  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <EditTaskHeader onClose={onClose} />

        <EditTaskForm isOpen={isOpen} onClose={onClose} task={task} />
      </div>
    </div>
  );
};

export default EditTaskModal;
