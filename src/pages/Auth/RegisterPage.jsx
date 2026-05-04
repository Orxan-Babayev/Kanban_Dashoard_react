import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { useForm } from "react-hook-form";
import { registerSchema } from "../../features/auth/model/registerSchema";
import { supabase } from "../../shared/api/supabase";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setAuth } from "../../entities/user/model/slice";
import { toast } from "sonner";

export const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) throw error;
      return data.session;
    },
    onSuccess: (session) => {
      if (session) {
        dispatch(setAuth({ user: session.user, session }));
      }
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    },
    onError: (err) => {
      toast.error("Logout failed", {
        description: err.message || "Something went wrong",
      });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = (data) => mutate(data);

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("email")} placeholder="Email" />
        {errors.email && <p>{errors.email.message}</p>}
        <input
          {...register("password")}
          type="password"
          placeholder="Password"
        />
        {errors.password && <p>{errors.password.message}</p>}
        <input
          {...register("passwordConfirm")}
          type="password"
          placeholder="Repeat Password"
        />
        {errors.passwordConfirm && <p>{errors.passwordConfirm.message}</p>}
        <button disabled={isPending} type="submit">
          {isPending ? "Account" : "Complite registering"}
        </button>
      </form>
    </div>
  );
};
