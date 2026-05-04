// src/features/kanban/createTask/useCreateTask.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { taskApi } from "../../entities/task/api";
import { addTask } from "../../store/slices/taskSlice";

export const useCreateTask = (boardId) => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskData) => taskApi.createTask(taskData, boardId),

    onSuccess: (newTask) => {
      dispatch(addTask(newTask));
      queryClient.invalidateQueries({ queryKey: ["tasks", boardId] });
    },

    onError: (error) => {
      console.error("Create task failed:", error.message);
    },
  });
};
