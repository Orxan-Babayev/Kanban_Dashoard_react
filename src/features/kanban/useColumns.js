import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";
import { toast } from "sonner";
import { columnApi } from "../../entities/columnApi";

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

export const useCreateColumn = (boardId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: columnApi.createColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
      toast.success("Column created ");
    },
    onError: (error) => {
      toast.error("Failed to create column", { description: error.message });
    },
  });
};

export const useUpdateColumn = (boardId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ columnId, ...updates }) =>
      columnApi.updateColumn(columnId, updates),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["columns", boardId],
      });
      toast.success("Column update");
    },
    onError: (error) => {
      toast.error("Failed to update column", { description: error.message });
    },
  });
};

export const useDeleteColumn = (boardId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: columnApi.deleteColumn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["columns", boardId] });
      toast.success("Column delete");
    },
    onError: (error) => {
      toast.error("Failed to delete column", {
        description: error.message,
      });
    },
  });
};
