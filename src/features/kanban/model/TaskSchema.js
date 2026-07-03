import * as z from "zod";

export const TaskSchema = z.object({
  title: z.string().min(3, "Başlıq minimum 3 simvol olmalıdır").max(200),
  assignee_id: z.string().optional(),
  due_date: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]),
});
