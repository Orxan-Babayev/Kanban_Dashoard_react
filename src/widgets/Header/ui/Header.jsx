import React from "react";
import { useLogout } from "../../../entities/user/model/hooks/useLogout";

export const Header = () => {
  const logoutMutation = useLogout();
  console.log(logoutMutation);

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div>
      <button disabled={logoutMutation.isPending} onClick={handleLogout}>
        {logoutMutation.isPending ? "Loading..." : "Logout"}
      </button>
    </div>
  );
};
