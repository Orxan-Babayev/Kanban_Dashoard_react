import React, { useState } from "react";

export const useKanbanModals = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState("");
  const [openComment, setOpenComment] = useState(false);
  const [taskComment, setTaskComment] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const openCreateModal = (columnId) => {
    setSelectedColumn(columnId);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setTaskToEdit(task);
    setIsEditModalOpen(true);
  };

  const openCommentModal = (task) => {
    setOpenComment(true);
    setTaskComment(task);
  };

  const openTaskDetailModal = (task) => {
    setSelectedTask(task);
  };

  const closeCreateModal = () => {
    setIsModalOpen(false);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  const closeCommentModal = () => {
    setOpenComment(false);
  };

  const closeTaskDetailModal = () => {
    setSelectedTask(null);
  };

  return {
    closeCreateModal,
    closeEditModal,
    closeCommentModal,
    closeTaskDetailModal,
    setSelectedTask,
    openComment,
    taskComment,
    isModalOpen,
    selectedColumn,
    isEditModalOpen,
    taskToEdit,
    selectedTask,
    openCreateModal,
    openEditModal,
    openCommentModal,
    openTaskDetailModal,
  };
};
