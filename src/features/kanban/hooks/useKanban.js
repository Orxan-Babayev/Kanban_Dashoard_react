import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { taskApi } from "../api/api";
import { setTasks } from "../../../store/slices/taskSlice";
import { updateTask } from "../../../store/slices/taskSlice";

export const useKanban = (boardId) => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const {
    data: tasks = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: [`tasks`, boardId],
    queryFn: () => taskApi.getAllTasks(boardId),
    onSuccess: (data) => dispatch(setTasks(data)),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ taskId, newColumnId }) => {
      taskApi.updateTaskStatus(taskId, newColumnId);
    },
    // OPTIMISTIC UPDATE BURADA BAŞLAYIR
    onMutate: async ({ taskId, newColumnId }) => {
      // 1. Köhnə sorğuları ləğv et
      await queryClient.cancelQueries({ queryKey: ["tasks", boardId] });

      // 2. Köhnə datanı yadda saxla (səhv olsa geri qaytarmaq üçün)
      const previousTasks = queryClient.getQueryData(["tasks", boardId]);

      // 3. Cache-i dərhal yenilə (UI dərhal dəyişsin)
      if (previousTasks) {
        const updatedTasks = previousTasks.map((task) =>
          task.id === taskId ? { ...task, column_id: newColumnId } : task,
        );
        queryClient.setQueryData(["tasks", boardId], updatedTasks);

        // Redux-ı da yenilə
        dispatch(updateTask({ id: taskId, column_id: newColumnId }));
      }

      return { previousTasks };
    },

    // Əgər serverdə xəta baş versə, köhnə vəziyyətə qaytar
    onError: (err, variables, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }
    },

    // Hər iki halda (uğurlu/uğursuz) datanı serverdən təzələ
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", boardId] });
    },
  });

  return {
    tasks,
    isLoading,
    error,
    updateTaskStatus: updateStatusMutation.mutate,
    isUpdating: updateStatusMutation.isPending,
  };
};
