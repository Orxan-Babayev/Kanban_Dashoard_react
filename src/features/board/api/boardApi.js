import { supabase } from "../../../shared/api/supabase";

export const boardApi = {
  // Get all boards for the current user
  getBoards: async () => {
    const { data, error } = await supabase
      .from("boards")
      .select("*")
      .order("updated_at", { ascending: false });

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
