import React, { useState } from "react";
import { useAddSubtask } from "../hooks/useAddSubtask";
import { useToggleSubtask } from "../hooks/useToggleSubtask";

export const useSubtasks = (task) => {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const addSubtask = useAddSubtask();
  const toggleSubtask = useToggleSubtask();

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;

    addSubtask.mutate({
      taskId: task.id,
      title: newSubtaskTitle.trim(),
    });

    setNewSubtaskTitle("");
  };

  const handleToggleSubtask = (subtaskId, currentValue) => {
    toggleSubtask.mutate({
      subtaskId,
      currentValue,
      taskId: task.id,
    });
    console.log(subtaskId, currentValue, task.id);
  };

  return {
    handleToggleSubtask,
    handleAddSubtask,
    newSubtaskTitle,
    setNewSubtaskTitle,
  };
};
