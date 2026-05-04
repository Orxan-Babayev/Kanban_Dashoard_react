import { useQuery } from "@tanstack/react-query";
import React from "react";
import { supabase } from "../../../../shared/api/supabase";

export const useGetUser = () => {
  const { data: userData } = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
  });
  const userId = userData?.id;

  return { userId };
};
