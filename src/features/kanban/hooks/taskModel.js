export const subtaskModel = {
  calculateProgress: (subtasks = []) => {
    if (subtasks.length === 0) return 0;

    const completedCount = subtasks.filter(
      (sub) => sub.is_completed === true,
    ).length;
    return Math.round((completedCount / subtasks.length) * 100);
  },

  isAllCompleted: (subtasks = []) => {
    if (subtasks.length === 0) return false;
    return subtasks.every((sub) => sub.is_completed === true);
  },

  getCompletedCount: (subtasks = []) => {
    return subtasks.filter((sub) => sub.is_completed === true).length;
  },

  toggleSubtask: (subtasks, subtaskId) => {
    return subtasks.map((sub) =>
      sub.id === subtaskId ? { ...sub, is_completed: !sub.is_completed } : sub,
    );
  },
};
