import { supabase } from "../../../shared/api/supabase";

export const dashboardApi = {
  getTotalTasks: async () => {
    const { count, error } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true });

    if (error) throw error;
    console.log(count);
    return count || 0;
  },

  getOngoingTasks: async () => {
    const { count, error } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .in("status", ["todo", "in_progress", "review"]);

    if (error) throw error;
    return count || 0;
  },

  getCompletedTasks: async () => {
    const { count, error } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("status", "done");

    if (error) throw error;
    return count || 0;
  },

  // getDueThisWeek: async () => {
  //   const today = new Date().toISOString().split("T")[0]; // yalnız tarix (2026-03-27)
  //   const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  //     .toISOString()
  //     .split("T")[0];

  //   const { count, error } = await supabase
  //     .from("tasks")
  //     .select("*", { count: "exact", head: true })
  //     .gte("due_date", today) // due_date >= today
  //     .lte("due_date", nextWeek) // due_date <= next week
  //     .neq("status", "done")
  //     .not("due_date", "is", null);
  //   // actually not needed because gte lt if null is not bigger from date

  //   if (error) throw error;
  //   return count || 0;
  // },

  getDueThisWeek: async () => {
    const today = new Date().toISOString().split("T")[0];
    const nextWeekDate = new Date();
    nextWeekDate.setDate(nextWeekDate.getDate() + 7);
    const nextWeek = nextWeekDate.toISOString().split("T")[0];

    const { count, error } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .gte("due_date", today)
      .lte("due_date", nextWeek)
      .neq("status", "done");
    // .not("due_date", "is", null) — не нужен, gte/lte уже отсеяли null

    if (error) {
      console.error("Supabase Error:", error.message);
      throw error;
    }

    return count || 0;
  },

  // Improved Overdue Tasks
  getOverdueTasks: async () => {
    const today = new Date().toISOString().split("T")[0];

    const { count, error } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .lt("due_date", today)
      .neq("status", "done")
      .not("due_date", "is", null);

    if (error) throw error;
    return count || 0;
  },

  getProjectsHealthData: async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("board_id, status, due_date")
      .new("status", "done");

    if (error) throw error;
    return data;
  },
};
