import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";
import { toast } from "sonner";

export function useUpdateMemberRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ member, newRole }) => {
      const table = member.isInvitation ? "invitations" : "board_members";

      const identifier = member.isInvitation ? "id" : "profile_id";
      const idValue = member.isInvitation ? member.id : member.profile_id;
      console.log(idValue);

      const { error } = await supabase
        .from(table)
        .update({ role: newRole })
        .eq(identifier, idValue);

      if (error) throw error;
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
