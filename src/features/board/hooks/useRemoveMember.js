import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../shared";
import { toast } from "sonner";

export function useRemoveMember(boardId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ member, board }) => {
      console.log(member);
      const table = member.isInvitation ? "invitations" : "board_members";
      console.log(table);
      const identifierColumn = member.isInvitation ? "id" : "profile_id";
      console.log(identifierColumn);
      const identifierValue = member.isInvitation
        ? member.id
        : member.profile_id;
      console.log(identifierValue);

      const { error } = await supabase
        .from(table)
        .delete()
        .eq(identifierColumn, identifierValue)
        .eq("board_id", boardId);

      if (error) throw error;

      await supabase.from("notifications").insert({
        user_id: identifierValue,
        type: "board_remove",
        title: "Layiheden Cixarildiz",
        message: `Siz ${board.title} layihesinden cixarilirsiz`,
        link_url: `/home`,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["board_members", boardId]);
      toast.success("Uzv siyahidan cixarildi");
    },
    onError: (error) => {
      toast.error(`Xeta ${error.message}`);
      console.log(`Xeta ${error.message}`);
    },
  });
}
