// src/widgets/kanban/CreateTaskModal.jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X } from "lucide-react";
import { useCreateTask } from "../../features/kanban/useCreateTask";
import { useBoardMember } from "../../features/kanban/useBoardMember";

const createTaskSchema = z.object({
  title: z.string().min(3, "Başlıq minimum 3 simvol olmalıdır").max(200),
  assignee_id: z.string().optional(),
  due_date: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
});

const CreateTaskModal = ({ isOpen, onClose, columnId, boardId }) => {
  const createTaskMutation = useCreateTask(boardId);
  const { data: members, isLoading, error } = useBoardMember(boardId);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      assignee_id: "",
      due_date: "",
      priority: "medium",
    },
  });

  const selectedPriority = watch("priority");

  const onSubmit = (data) => {
    const taskData = {
      ...data,
      column_id: columnId,
    };

    console.log(columnId);

    createTaskMutation.mutate(taskData, {
      onSuccess: () => {
        reset();
        onClose();
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Yeni Task Yarat
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Başlığı *
            </label>
            <input
              {...register("title")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
              placeholder="Task başlığını yazın..."
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Assignee */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              İcraçı
            </label>
            <select
              {...register("assignee_id")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 bg-white"
            >
              <option value="">İcraçı seçin (opsional)</option>
              {/* Members siyahısını burada əlavə edəcəyik */}
              {members.map((member) => (
                <option
                  key={member.profile_id || member.id}
                  value={member.profile_id}
                >
                  {member.profiles?.full_name}
                </option>
              ))}
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bitmə Tarixi
            </label>
            <input
              type="date"
              {...register("due_date")}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Priority Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prioritet
            </label>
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {isSubmitting ? "Yaradılır..." : "Task Yarat"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;
