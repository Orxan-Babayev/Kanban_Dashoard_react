import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../shared/api/supabase";

export function useUploadAttachment(taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file) => {
      console.log(file);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error("Istifadeci tapilmadi");

      const fileExt = file.name.split(".").pop();
      console.log(fileExt);
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
      const filePath = `${taskId}/${fileName}`;

      console.log(filePath);

      const { data: storageData, error: storageError } = await supabase.storage
        .from("task-attachments")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (storageError) throw new Error(storageError.message);

      const {
        data: { publicUrl },
      } = supabase.storage.from("task-attachments").getPublicUrl(filePath);

      const { data: dbData, error: dbError } = await supabase
        .from("task_attachments")
        .insert([
          {
            task_id: taskId,
            file_url: publicUrl,
            file_name: file.name,
            file_size: Math.round(file.size / 1024),
            user_id: user.id,
          },
        ])
        .select()
        .single();

      if (dbError) {
        await supabase.storage.from("task-attachments").remove([filePath]);
        throw new Error(`Data baza xetasi ${dbError.message}`);
      }
      console.log(dbData);

      return dbData;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task_attachments", taskId] });
    },
  });
}

export function useAttachment(taskId) {
  return useQuery({
    queryKey: ["task_attachments", taskId],
    queryFn: async () => {
      if (!taskId) return [];

      const { data, error } = await supabase
        .from("task_attachments")
        .select("*")
        .eq("task_id", taskId)
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data;
    },
    enabled: !!taskId,
  });
}

export function useDeleteAttachment(taskId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ attachmentId, fileUrl }) => {
      // 1. File URL-dən Storage-dəki daxili path-i tapırıq
      // Nümunə URL: .../storage/v1/object/public/task-attachments/TASK_ID/filename.jpg

      const urlParts = fileUrl.split("task-attachments");
      const filePath = urlParts[1];

      if (!filePath) throw new Error("Fayl yolu tapilmadi");

      const { error: storageError } = await supabase.storage
        .from("task-attachmnets")
        .remove([filePath]);

      if (storageError)
        throw new Error(`Storage-dən silinmə xətası ${storageError.message} `);

      const { error } = await supabase
        .from("task_attachments")
        .delete()
        .eq("id", attachmentId);

      if (error)
        throw new Error(`Database-dən silinmə xətası ${error.message} `);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task_attachments", taskId] });
    },
  });
}
