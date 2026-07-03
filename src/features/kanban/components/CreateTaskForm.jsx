import { useBoardMember } from "../../board/";
import { useCreateTaskForm } from "../hooks/useCreateTaskForm";

export const CreateTaskForm = ({ onClose, columnId, boardId }) => {
  const { data: members, isLoading, error } = useBoardMember(boardId);
  const {
    handleSubmit,
    onSubmit,
    register,
    errors,
    setValue,
    selectedPriority,
    isPending,
  } = useCreateTaskForm(onClose, columnId, boardId);

  return (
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
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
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
          {members?.map((member) => (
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
        disabled={isPending}
        className="w-full py-4 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 disabled:bg-gray-400 transition"
      >
        {isPending ? "Yaradılır..." : "Task Yarat"}
      </button>
    </form>
  );
};
