import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";

export function useColumns(boardId) {
  return useQuery({
    queryKey: ["columns", boardId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("columns")
        .select("*")
        .eq("board_id", boardId)
        .order("position", { ascending: true });

      if (error) throw new Error(error.message);

      return data;
    },
    enabled: !!boardId,
  });
}
