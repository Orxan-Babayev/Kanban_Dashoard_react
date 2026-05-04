// src/features/kanban/editTask/useEditTask.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { taskApi } from "../../entities/task/api";
import { updateTask } from "../../store/slices/taskSlice";

export const useEditTask = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, taskData }) => taskApi.updateTask(taskId, taskData),

    onSuccess: (updatedTask) => {
      dispatch(updateTask(updatedTask)); // Update in Redux
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (error) => {
      console.error("Failed to update task:", error.message);
      alert("Task yenilənə bilmədi.");
    },
  });
};
