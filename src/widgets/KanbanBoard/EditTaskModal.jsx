// src/widgets/kanban/EditTaskModal.jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";
import { useEditTask } from "../../features/kanban/useUpdateTaks";
import { useEffect } from "react";

const editTaskSchema = z.object({
  title: z.string().min(3, "Başlıq minimum 3 simvol olmalıdır"),
  assignee_id: z.string().optional(),
  due_date: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
});

const EditTaskModal = ({ isOpen, onClose, task }) => {
  const editTaskMutation = useEditTask();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editTaskSchema),
  });

  const selectedPriority = watch("priority");

  // Fill form with existing task data when modal opens
  useEffect(() => {
    if (isOpen && task) {
      reset({
        title: task.title,
        assignee_id: task.assignee_id || "",
        due_date: task.due_date ? task.due_date.split("T")[0] : "",
        priority: task.priority || "medium",
      });
    }
  }, [isOpen, task, reset]);

  const onSubmit = (data) => {
    editTaskMutation.mutate(
      {
        taskId: task.id,
        taskData: data,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center px-6 py-5 border-b">
          <h2 className="text-xl font-semibold">Taskı Redaktə Et</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">
              Task Başlığı *
            </label>
            <input
              {...register("title")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">İcraçı</label>
            <select
              {...register("assignee_id")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl"
            >
              <option value="">İcraçı seçin</option>
              {/* Members will be added later */}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Bitmə Tarixi
            </label>
            <input
              type="date"
              {...register("due_date")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Prioritet</label>
            <div className="grid grid-cols-4 gap-2">
              {["low", "medium", "high", "urgent"].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setValue("priority", level)}
                  className={`py-3 text-sm font-medium rounded-2xl transition capitalize ${
                    selectedPriority === level
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isSubmitting ? "Yenilənir..." : "Dəyişiklikləri Saxla"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
