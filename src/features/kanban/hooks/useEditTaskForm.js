import { useEditTask } from "./useUpdateTaks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { TaskSchema } from "../model/TaskSchema";

export const useEditTaskForm = (isOpen, onClose, task) => {
  const editTaskMutation = useEditTask();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(TaskSchema),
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
  return {
    handleSubmit,
    onSubmit,
    register,
    errors,
    setValue,
    selectedPriority,
    isSubmitting,
    isPending: editTaskMutation.isPending,
  };
};
