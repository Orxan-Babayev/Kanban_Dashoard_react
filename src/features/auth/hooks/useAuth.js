import { useSelector } from "react-redux";
import { useLogout } from "./useLogout";

export const useAuth = () => {
  const authState = useSelector((state) => state.user);

  const logoutMutation = useLogout();

  return {
    user: authState.user,
    session: authState.session,
    isAuthenticated: authState.isAuthenticated,
    isInitializing: authState.isInitializing,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
  };
};
