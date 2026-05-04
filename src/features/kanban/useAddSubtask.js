// src/features/kanban/subtask/useAddSubtask.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { taskApi } from "../../entities/task/api";

export const useAddSubtask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, title }) => taskApi.addSubtask(taskId, title),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (error) => {
      console.error("Failed to add subtask:", error.message);
    },
  });
};
