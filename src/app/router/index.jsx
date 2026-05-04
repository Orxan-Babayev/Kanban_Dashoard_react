import { createBrowserRouter, Navigate } from "react-router-dom";

// Pages
import { DashboardPage } from "../../pages/Dashboard/DashboardPage";
import BoardPage from "../../pages/Board/BoardPage";
import { LoginPage } from "../../pages/Auth/LoginPage";
import { RegisterPage } from "../../pages/Auth/RegisterPage";
// import { ErrorPage } from "../../pages/ErrorPage"; // Sənin Error komponentin

// Widgets
// import { KanbanBoard } from "../../widgets/KanbanBoard/KanbanBoard";
// import { BoardAnalytics } from "../../widgets/DashboardStats/BoardAnalytics";

// Layout & Guard
import { AppLayout } from "../layouts/AppLayout";
import { ProtectedRoute } from "./ProtectedRoute"; // Auth yoxlayan komponent
import Home from "../../pages/Home/Home";
import { BoardLayout } from "../layouts/BoardLayout";

export const router = createBrowserRouter([
  // --- PUBLIC ROUTES ---
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },

  // --- PRIVATE (PROTECTED) ROUTES ---
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    // errorElement: <ErrorPage />, // Burada xəta olsa, bu komponent görünəcək
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: "home",
        element: <Home />,
      },

      {
        path: "board/:boardId",
        element: <BoardLayout />,

        children: [
          {
            index: true, // /board/123 yazanda birbaşa kanban açılsın
            element: <Navigate to="kanban" replace />,
          },
          {
            path: "kanban",
            element: <BoardPage />,
          },
          {
            path: "analytics",
            element: <DashboardPage />, // Sənin analiz səhifən
          },
        ],
      },
    ],
  },

  // --- 404 NOT FOUND ---
  {
    path: "*",
    element: <Navigate to="/home" replace />, // Və ya xüsusi bir 404 səhifəsi
  },
]);
