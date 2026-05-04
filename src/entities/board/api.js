import { supabase } from "../../shared/api/supabase";

export const boardapi = {
  getAllMyBoards: async (userId) => {
    const { data, error } = await supabase
      .from("boards")
      .select("*") // Əgər RLS yoxdursa, userId ilə filtrləyirik
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  },
};
