import { z } from "zod";

export const registerSchema = z
  .object({
    email: z.string().email("Enter correct email"),
    password: z.string().min(6, "Password should be at least 6 symbols"),
    passwordConfirm: z.string().min(6, "Confirm password"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Password did not correct",
    path: ["passwordConfirm"],
  });
