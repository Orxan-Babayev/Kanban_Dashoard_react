import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateTask } from "../hooks/useCreateTask";
import { TaskSchema } from "../model/TaskSchema";

export const useCreateTaskForm = (onClose, columnId, boardId) => {
  const createTaskMutation = useCreateTask(boardId);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(TaskSchema),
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

    createTaskMutation.mutate(taskData, {
      onSuccess: () => {
        reset();
        onClose();
      },
    });
  };

  return {
    handleSubmit,
    onSubmit,
    register,
    errors,
    setValue,
    selectedPriority,
    isPending: createTaskMutation.isPending,
  };
};
