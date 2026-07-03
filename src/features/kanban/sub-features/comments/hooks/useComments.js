import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../../../../shared/api/supabase";
import { comment } from "postcss";
import { toast } from "sonner";

export function useComments(taskId) {
  return useQuery({
    queryKey: ["comments", taskId],
    queryFn: async () => {
      if (!taskId) return [];
      const { data, error } = await supabase
        .from("comments")
        .select(` *, profiles:user_id (full_name, avatar_url)`)
        .eq("task_id", taskId)
        .order("created_at", { ascending: true });

      if (error) throw new Error(error.message);

      return data || [];
    },
    enabled: !!taskId,
  });
}

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();

      return data.user;
    },
  });
}

export function useAddComment(taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ text, parentId = null }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error("User not authenticated");

      const { data, error } = await supabase
        .from("comments")
        .insert([
          {
            text,
            task_id: taskId,
            user_id: user.id,
            parent_id: parentId,
          },
        ])
        .select();

      if (error) throw new Error(error.message);

      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", taskId] });
    },
  });
}

export function useDeleteComment(taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id }) => {
      const { data, error } = await supabase
        .from("comments")
        .delete()
        .eq("id", id);
      console.log(id);

      if (error) throw new Error(error.message);

      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", taskId] });
    },
  });
}

comment.reactions?.length > 0;

export function useToggleComment(taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ commentId, emoji, currentReactions }) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      console.log(user);

      if (!user) throw new Error("User not authenticated");

      let updatedReactions = [...(currentReactions || [])];
      const existingReactionIndex = updatedReactions.findIndex(
        (r) => r.emoji === emoji,
      );

      if (existingReactionIndex > -1) {
        const reaction = updatedReactions[existingReactionIndex];
        const userIndex = reaction.users.indexOf(user.id);

        if (userIndex > -1) {
          reaction.users.splice(userIndex, 1);
          reaction.count -= 1;
        } else {
          reaction.users.push(user.id);
          reaction.count += 1;
        }

        if (reaction.count === 0) {
          updatedReactions.splice(existingReactionIndex, 1);
        }
      } else {
        updatedReactions.push({
          emoji,
          count: 1,
          users: [user.id],
        });
      }

      const { data, error } = await supabase
        .from("comments")
        .update({ reactions: updatedReactions })
        .eq("id", commentId)
        .select();

      if (error) throw new Error(error.message);
      console.log(updatedReactions);

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", taskId] });
      toast("emoji added");
    },
    onError: (error) => {
      toast(error.message);
    },
  });
}
