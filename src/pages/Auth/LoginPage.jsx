import { useMutation } from "@tanstack/react-query";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../shared/api/supabase";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { loginSchema } from "../../features/auth/model/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { setAuth } from "../../entities/user/model/slice";

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  console.log(navigate);

  // 1. TanStack Query Mutation
  const { mutate, isPending } = useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      console.log(data);
      if (error) throw error;

      return data.session;
    },
    onSuccess: (session) => {
      if (session) {
        dispatch(setAuth({ user: session.user, session })); // ← setAuth used here
      }
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    },
    onError: (error) => {
      toast.error("Logout failed", {
        description: error.message || "Something went wrong",
      });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });
  console.log(errors);

  const onSubmit = (data) => mutate(data);

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input {...register("email")} id="email" placeholder="Email" />
          {errors.email && <p>{errors.email.message}</p>}
        </div>
        <div>
          <input
            {...register("password")}
            type="password"
            id="password"
            placeholder="Password"
          />
          {errors.password && <p>{errors.password.message}</p>}
        </div>
        <button type="submit" disabled={isPending}>
          {isPending ? "Loading" : "Enter"}
        </button>
      </form>
    </div>
  );
};
