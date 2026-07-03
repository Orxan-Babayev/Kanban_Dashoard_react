import { supabase } from "../../../shared";

export const boardApi = {
  getAllMyBoards: async (userId) => {
    const { data, error } = await supabase
      .from("boards")
      .select("*") // Əgər RLS yoxdursa, userId ilə filtrləyirik
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },

  // Get single board with its columns and tasks
  getBoardById: async (boardId) => {
    const { data, error } = await supabase
      .from("boards")
      .select(
        `*,
        columns (
          *,
          tasks (*)
      ) `,
      )
      .eq("id", boardId)
      .single();

    if (error) throw error;
    console.log(data);
    return data;
  },

  // Create a new board
  createBoard: async (newBoard) => {
    console.log(newBoard);
    const { data, error } = await supabase
      .from("boards")
      .insert([newBoard])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  // Update board
  updateBoard: async (boardId, updates) => {
    const { data, error } = await supabase
      .from("boards")
      .update(updates)
      .eq("id", boardId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete board
  deleteBoard: async (boardId) => {
    console.log(boardId);
    const { error } = await supabase.from("boards").delete().eq("id", boardId);

    if (error) throw error;
    return true;
  },
};
