import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter right email"),
  password: z.string().min(6, "Password should at least be 6 symbols"),
});
