import { supabase } from "../../../shared";

export const taskApi = {
  getAllTasks: async (boardId) => {
    const { data, error } = await supabase
      .from("tasks")
      .select(
        `*, assignee: profiles(id, full_name, avatar_url),
         subtasks(id, title, is_completed)
        `,
      )
      .eq("board_id", boardId)
      .order(`position`, { ascending: true });
    console.log(data);

    if (error) throw error;
    return data || [];
  },

  toggleSubtask: async (subtaskId, currentValue) => {
    const { error } = await supabase
      .from("subtasks")
      .update({ is_completed: !currentValue })
      .eq("id", subtaskId);

    if (error) throw error;
  },

  addSubtask: async (taskId, title) => {
    const { data, error } = await supabase
      .from("subtasks")
      .insert([
        {
          task_id: taskId,
          title: title.trim(),
          is_completed: false,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  updateTaskStatus: async (taskId, newColumnId) => {
    const now = new Date().toISOString();

    const updateData = {
      column_id: newColumnId,
      updated_at: now,
      // completed_at: newStatus === `done` ? now : null,
    };

    const { error } = await supabase
      .from(`tasks`)
      .update(updateData)
      .eq(`id`, taskId);

    if (error) throw error;
    // return true;
  },

  createTask: async (taskData, boardId) => {
    const { data, error } = await supabase
      .from("tasks")
      .insert([
        {
          title: taskData.title,
          status: taskData.status,
          board_id: boardId,
          assignee_id: taskData.assignee_id || null,
          due_date: taskData.due_date || null,
          priority: taskData.priority || "medium",
          position: Date.now(),
          column_id: taskData.column_id,
        },
      ])
      .select(
        `
      *,
      assignee:profiles(id, full_name, avatar_url),
      subtasks(id, title, is_completed)
    `,
      )
      .single();

    await supabase.from("notifications").insert({
      user_id: taskData.assignee_id,
      type: "task_assignment",
      title: "Yeni tapsiriq",
      message: ` Size yeni ${taskData.title} tapsiriqi teyin edildi `,
      link_url: `${boardId}/kanban`,
    });

    if (error) {
      console.error("Create task error:", error);
      throw error;
    }

    return data;
  },
  updateTask: async (taskId, taskData) => {
    const { data, error } = await supabase
      .from("tasks")
      .update({
        title: taskData.title,
        assignee_id: taskData.assignee_id || null,
        due_date: taskData.due_date || null,
        priority: taskData.priority,
      })
      .eq("id", taskId)
      .select(
        `
        *,
        assignee:profiles(id, full_name, avatar_url),
        subtasks(id, title, is_completed)
      `,
      )
      .single();

    if (error) throw error;
    return data;
  },
};
