import { Outlet } from "react-router-dom";
import { Sidebar } from "../../features/sidebar";
import { Notifications, useNotifications } from "../../features/notifications";

export const AppLayout = () => {
  const unreadCount = useNotifications();
  return (
    <div className="flex w-screen h-screen bg-zinc-950 text-white overflow-hidden">
      {/* 1. Sol tərəfdə sabit Sidebar */}

      <Sidebar
        unreadCount={unreadCount}
        notificationDrawerSlot={<Notifications />}
      />

      {/* 2. Sağ tərəfdəki əsas hissə */}

      <main className="flex-1 h-screen overflow-y-auto bg-zinc-950">
        {/* Bura dinamik olaraq Dashboard və ya Board gələcək */}
        <Outlet />
      </main>
    </div>
  );
};
