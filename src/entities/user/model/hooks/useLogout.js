import { useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../../shared/api/supabase";
import { logout } from "../slice";
import { toast } from "sonner";

export const useLogout = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    },
    onSuccess: () => {
      dispatch(logout()); // Clear Redux state
      queryClient.clear(); // Optional: Clear all cached data
      // You can also navigate to /login here if you want
    },
    onError: (error) => {
      toast.error("Logout failed", {
        description: error.message || "Something went wrong",
      });
    },
  });
};
