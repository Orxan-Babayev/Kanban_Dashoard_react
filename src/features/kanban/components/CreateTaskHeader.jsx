import { X } from "lucide-react";

export const CreateTaskHeader = ({ onClose }) => {
  return (
    <div className="flex justify-between items-center px-6 py-5 border-b">
      <h2 className="text-xl font-semibold text-gray-900">Yeni Task Yarat</h2>
      <button
        onClick={onClose}
        className="text-gray-500 hover:text-gray-700 transition"
      >
        <X size={24} />
      </button>
    </div>
  );
};
