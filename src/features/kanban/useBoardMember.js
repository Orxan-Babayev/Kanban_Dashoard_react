import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";

export function useBoardMember(boardId) {
  return useQuery({
    queryKey: ["board_members", boardId],
    queryFn: async () => {
      const [membersRes, invitesRes] = await Promise.all([
        supabase
          .from("board_members")
          .select(
            ` role, status, profile_id, profiles:profile_id (id, full_name, avatar_url, email )`,
          )
          .eq("board_id", boardId),

        supabase
          .from("invitations")
          .select(`id, role, status, email`)
          .eq("board_id", boardId)
          .eq("status", "pending"),
      ]);

      if (membersRes.error) throw membersRes.error;
      if (invitesRes.error) throw invitesRes.error;

      const combined = [
        ...membersRes.data,
        ...invitesRes.data.map((inv) => ({
          id: inv.id,
          role: inv.role,
          status: inv.status,
          isInvitation: true,
          profiles: {
            full_name: inv.email.split("@")[0],
            email: inv.email,
            avatar_url: null,
          },
        })),
      ];

      console.log(combined);

      return combined;
    },

    enabled: !!boardId,
  });
}
