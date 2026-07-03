import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../shared";
import { toast } from "sonner";

export function useUpdateMemberRole(boardId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ member, newRole, board }) => {
      const table = "board_members";

      const identifier = "profile_id";
      const idValue = member.profile_id;
      console.log(idValue);

      const { error } = await supabase
        .from(table)
        .update({ role: newRole })
        .eq(identifier, idValue);

      if (error) throw error;

      await supabase.from("notifications").insert({
        user_id: idValue,
        type: "board_role",
        title: "Board role deyisdi",
        message: `Sizin ${board.title} daki rolunuz ${newRole} deyisdirildi `,
        link_url: `${boardId}/kanban`,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["board_members"]);
      toast.success("Rol ugurla deyisdirildi");
    },
    onError: (error) => {
      toast.error(`Xeta ${error.message}`);
    },
  });
}
