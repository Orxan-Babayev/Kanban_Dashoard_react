import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";

export const useInviteToBoard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ boardId, email, role = "member" }) => {
      // Supabase RPC funksiyasını çağırırıq (invite_to_board)
      const { error } = await supabase.rpc("invite_to_board", {
        p_board_id: boardId,
        p_email: email,
        p_role: role,
      });

      if (error) {
        console.error("Invite error:", error);
        throw error;
      }
    },

    onSuccess: (_, variables) => {
      // Cache-i yeniləyirik
      queryClient.invalidateQueries({
        queryKey: ["boardMembers", variables.boardId],
      });
      queryClient.invalidateQueries({ queryKey: ["invitations"] });

      console.log(`✅ Dəvət göndərildi: ${variables.email}`);
    },

    onError: (error) => {
      console.error("Dəvət göndərmə xətası:", error.message);

      if (error.message.includes("unique")) {
        alert("Bu email artıq board-a dəvət olunub.");
      } else {
        alert("Dəvət göndərilərkən xəta baş verdi.");
      }
    },
  });
};
