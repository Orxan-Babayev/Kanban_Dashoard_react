import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export const useKanbanFilter = (tasks) => {
  const [searchParams, setSerchParams] = useSearchParams();
  // console.log(searchParams);
  // console.log(members);

  const searchTerm = searchParams.get("search")?.toLocaleLowerCase() || "";
  const priorityFilter = searchParams.get("priority") || "all";
  const assigneeFilter = searchParams.get("assignee") || "all";
  // console.log(assigneeFilter);

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    // console.log(newParams);
    if (value && value !== "all") {
      newParams.set(key, value);
      // console.log(newParams);
    } else {
      newParams.delete(key);
    }
    setSerchParams(newParams);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm);
      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;
      const matchesAssignee =
        assigneeFilter === "all" || task.assignee_id === assigneeFilter;
      console.log(
        task.assignee === assigneeFilter,
        task.assignee,
        assigneeFilter,
      );
      return matchesSearch && matchesPriority && matchesAssignee;
    });
  }, [tasks, searchTerm, priorityFilter, assigneeFilter]);

  return {
    searchTerm,
    priorityFilter,
    assigneeFilter,
    updateFilter,
    filteredTasks,
  };
};
