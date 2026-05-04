import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "../api/dashboardApi";
import { useBoards } from "./useBoards";

export const useDashboardStats = () => {
  const totalTasksQuery = useQuery({
    queryKey: ["totalTasks"],
    queryFn: dashboardApi.getTotalTasks,
  });

  const ongoingTasksQuery = useQuery({
    queryKey: ["ongoingTasks"],
    queryFn: dashboardApi.getOngoingTasks,
  });

  const completedTasksQuery = useQuery({
    queryKey: ["completedTasks"],
    queryFn: dashboardApi.getCompletedTasks,
  });

  const dueThisWeekQuery = useQuery({
    queryKey: ["dueThisWeek"],
    queryFn: dashboardApi.getDueThisWeek,
  });

  const overdueTasksQuery = useQuery({
    queryKey: ["overdueTasks"],
    queryFn: dashboardApi.getOverdueTasks,
  });

  console.log(
    totalTasksQuery,
    ongoingTasksQuery,
    completedTasksQuery,
    dueThisWeekQuery,
  );

  const completionRate =
    totalTasksQuery.data > 0
      ? Math.round((completedTasksQuery.data / totalTasksQuery.data) * 100)
      : 0;

  const { data: healthData } = useQuery({
    queryKey: ["projectsHealth"],
    queryFn: dashboardApi.getProjectsHealthData,
  });

  const getProjectStatus = (boardId) => {
    const projectTask = healthData?.filter((t) => t.board_id === boardId) || [];
    const today = new Date();

    const overdueCount = projectTask.filter(
      (t) => t.due_date && new Date(t.due_date) < today,
    ).length;

    if (overdueCount >= 3)
      return { label: "Delayed", color: "text-red-600", bg: "bg-red-50" };
    if (overdueCount > 0)
      return { label: "At Risk", color: "text-amber-600", bg: "bg-amber-50" };
    return { label: "On Track", color: "text-green-600", bg: "bg-green-50" };
  };

  return {
    totalProjects: useBoards().data?.length || 0,
    totalTasks: totalTasksQuery.data ?? 0, // using nullish coalescing (better than || 0)
    ongoingTasks: ongoingTasksQuery.data ?? 0,
    completedTasks: completedTasksQuery.data ?? 0,
    completionRate,
    getProjectStatus,
    dueThisWeek: dueThisWeekQuery.data ?? 0,
    overdueTasks: overdueTasksQuery.data ?? 0,
    isLoading:
      totalTasksQuery.isLoading ||
      ongoingTasksQuery.isLoading ||
      completedTasksQuery.isLoading,
  };
};
