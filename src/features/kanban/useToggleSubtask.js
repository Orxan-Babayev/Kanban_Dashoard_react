// src/features/kanban/subtask/useToggleSubtask.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { taskApi } from "../../entities/task/api";
import { updateTask } from "../../store/slices/taskSlice";
import { subtaskModel } from "../../entities/task/taskModel";

export const useToggleSubtask = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ subtaskId, currentValue, taskId }) =>
      taskApi.toggleSubtask(subtaskId, currentValue),

    // Optimistic Update - Runs before the API call
    onMutate: async ({ subtaskId, currentValue, taskId }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      // Get current data
      const previousTasks = queryClient.getQueryData(["tasks"]);

      // Optimistically update the cache
      if (previousTasks) {
        const updatedTasks = previousTasks.map((task) => {
          if (task.id === taskId && task.subtasks) {
            return {
              ...task,
              subtasks: subtaskModel.toggleSubtask(task.subtasks, subtaskId),
            };
          }
          return task;
        });

        queryClient.setQueryData(["tasks"], updatedTasks);

        // Also update Redux store
        dispatch(
          updateTask({
            id: taskId,
            subtasks: updatedTasks.find((t) => t.id === taskId)?.subtasks,
          }),
        );
      }

      return { previousTasks };
    },

    // If error, rollback
    onError: (err, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }
      console.error("Failed to toggle subtask:", err);
    },

    // Always refetch after success or error
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
