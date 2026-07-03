import { useEditTaskForm } from "../hooks/useEditTaskForm";

export const EditTaskForm = ({ isOpen, onClose, task }) => {
  const {
    handleSubmit,
    onSubmit,
    register,
    errors,
    setValue,
    selectedPriority,
    isPending,
  } = useEditTaskForm(isOpen, onClose, task);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">Task Başlığı *</label>
        <input
          {...register("title")}
          className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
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
        <label className="block text-sm font-medium mb-1">Bitmə Tarixi</label>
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
        disabled={isPending}
        className="w-full py-4 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 disabled:bg-gray-400"
      >
        {isPending ? "Yenilənir..." : "Dəyişiklikləri Saxla"}
      </button>
    </form>
  );
};
