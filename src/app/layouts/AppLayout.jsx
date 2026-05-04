import { Outlet } from "react-router-dom";
import { Header } from "../../widgets/Header"; // Header də həmçinin
import { Sidebar } from "../../widgets/Sidebar";

export const AppLayout = () => {
  return (
    <div className="app-layout">
      {/* 1. Sol tərəfdə sabit Sidebar */}
      <aside className="sidebar-wrapper">
        <Sidebar />
      </aside>

      {/* 2. Sağ tərəfdəki əsas hissə */}
      <div className="main-wrapper">
        <header className="header-wrapper">
          <Header />
        </header>

        <main className="content-area">
          {/* Bura dinamik olaraq Dashboard və ya Board gələcək */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};
