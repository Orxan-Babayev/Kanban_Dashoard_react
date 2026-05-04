import { useSelector } from "react-redux";
import { useAuthInitializer } from "../entities/user/model/hooks/useAuthInitializer";
import { router } from "./router";
import { RouterProvider } from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "sonner";

export const AppContent = () => {
  const { isInitializing } = useSelector((state) => state.user);

  useAuthInitializer();

  if (isInitializing) {
    return (
      <div>
        <p>Yüklənir...</p>
      </div>
    );
  }
  return (
    <>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
      <Toaster position="top-center" richColors closeButton duration={3000} />
    </>
  );
};
