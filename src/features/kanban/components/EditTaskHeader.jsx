import { X } from "lucide-react";
import React from "react";

export const EditTaskHeader = ({ onClose }) => {
  return (
    <div className="flex justify-between items-center px-6 py-5 border-b">
      <h2 className="text-xl font-semibold">Taskı Redaktə Et</h2>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
        <X size={24} />
      </button>
    </div>
  );
};
