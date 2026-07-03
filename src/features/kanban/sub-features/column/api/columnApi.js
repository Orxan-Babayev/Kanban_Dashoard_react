import { supabase } from "../../../../../shared/api/supabase";

export const columnApi = {
  createColumn: async (newColumn) => {
    const { data, error } = await supabase
      .from("columns")
      .insert([newColumn])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  updateColumn: async (columnId, updates) => {
    console.log(columnId, updates);
    const { data, error } = await supabase
      .from("columns")
      .update(updates)
      .eq("id", columnId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  deleteColumn: async (columnId) => {
    const { error } = await supabase
      .from("columns")
      .delete()
      .eq("id", columnId);

    if (error) throw error;
    return true;
  },
};
