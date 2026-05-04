import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { boardApi } from "../api/boardApi";
import { toast } from "sonner";

export const useBoards = () => {
  return useQuery({
    queryKey: ["boards"],
    queryFn: boardApi.getBoards,
    staleTime: 1000 * 6,
  });
};

export const useBoard = (boardId) => {
  return useQuery({
    queryKey: ["board".boardId],
    queryFn: () => boardApi.getBoardByIp(boardId),
    enabled: !!boardId,
  });
};

export const useCreateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: boardApi.createBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
      toast.success("Project created successfuly");
    },
    onError: (error) => {
      toast.error("Failed to create project", {
        description: error.message,
      });
    },
  });
};

export const useUpdateBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ boardId, updates }) =>
      boardApi.updateBoard(boardId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
      toast.success("Project updated");
    },
    onError: (error) => {
      toast.error("Failed to update", { description: error.message });
    },
  });
};

export const useDeleteBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: boardApi.deleteBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards"] });
      toast.success("Project deleted");
    },
    onError: (error) => {
      toast.error("Failed to delete project", {
        description: error.message,
      });
    },
  });
};
