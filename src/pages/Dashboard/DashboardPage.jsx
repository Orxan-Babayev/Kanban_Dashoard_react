// import React from "react";
// import {
//   useBoards,
//   useCreateBoard,
// } from "../../features/board/hooks/useBoards";
// import { useAuth } from "../../entities/user/model/hooks/useAuth";
// import { toast } from "sonner";

// export const DashboardPage = () => {
//   const { data: boards = [], isLoading, error } = useBoards();
//   const createBoardMutation = useCreateBoard();
//   const { user } = useAuth();

//   const handleCreateBoard = () => {
//     const title = prompt("Enter Project Name:");
//     if (!title || !title.trim()) return;

//     createBoardMutation.mutate(title.trim());
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-xl">Loading your workspace...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-8 text-red-600">
//         Error loading data: {error.message}
//       </div>
//     );
//   }

//   return (
//     <div className="p-8 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="mb-10">
//         <h1 className="text-4xl font-bold text-gray-900">
//           Welcome back, {user?.email?.split("@")[0] || "User"}
//         </h1>
//         <p className="text-gray-600 mt-2">
//           Here's what's happening across your projects
//         </p>
//       </div>

//       {/* Statistics Overview */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//         <div className="bg-white p-6 rounded-3xl shadow flex flex-col">
//           <p className="text-gray-500 text-sm">Total Projects</p>
//           <p className="text-5xl font-bold mt-3">{boards.length}</p>
//         </div>

//         <div className="bg-white p-6 rounded-3xl shadow flex flex-col">
//           <p className="text-gray-500 text-sm">Ongoing Tasks</p>
//           <p className="text-5xl font-bold mt-3 text-orange-600">24</p>
//         </div>

//         <div className="bg-white p-6 rounded-3xl shadow flex flex-col">
//           <p className="text-gray-500 text-sm">Completed Tasks</p>
//           <p className="text-5xl font-bold mt-3 text-green-600">87</p>
//         </div>

//         <div className="bg-white p-6 rounded-3xl shadow flex flex-col">
//           <p className="text-gray-500 text-sm">Due This Week</p>
//           <p className="text-5xl font-bold mt-3 text-red-600">9</p>
//         </div>
//       </div>

//       {/* Quick Actions & Recent Projects */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//         {/* Recent Projects */}
//         <div className="lg:col-span-7">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-semibold">Recent Projects</h2>
//             <button
//               onClick={handleCreateBoard}
//               disabled={createBoardMutation.isPending}
//               className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-2.5 rounded-xl text-sm font-medium"
//             >
//               + New Project
//             </button>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {boards.slice(0, 6).map((board) => (
//               <div
//                 key={board.id}
//                 onClick={() => (window.location.href = `/board/${board.id}`)}
//                 className="bg-white rounded-3xl shadow hover:shadow-xl transition-all cursor-pointer p-6"
//               >
//                 <div className="flex items-center gap-3 mb-4">
//                   <div
//                     className="w-10 h-10 rounded-2xl"
//                     style={{
//                       backgroundColor: board.background_color || "#3b82f6",
//                     }}
//                   />
//                   <div>
//                     <h3 className="font-semibold text-lg">{board.title}</h3>
//                     <p className="text-xs text-gray-500">
//                       Updated {new Date(board.updated_at).toLocaleDateString()}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Side Panel - Quick Stats */}
//         <div className="lg:col-span-5 space-y-6">
//           <div className="bg-white rounded-3xl shadow p-6">
//             <h3 className="font-semibold mb-4">Project Health</h3>
//             <div className="space-y-4">
//               <div className="flex justify-between">
//                 <span className="text-gray-600">On Track</span>
//                 <span className="font-medium text-green-600">12 Projects</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">At Risk</span>
//                 <span className="font-medium text-orange-600">3 Projects</span>
//               </div>
//               <div className="flex justify-between">
//                 <span className="text-gray-600">Delayed</span>
//                 <span className="font-medium text-red-600">2 Projects</span>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-3xl shadow p-6">
//             <h3 className="font-semibold mb-4">Team Activity</h3>
//             <p className="text-gray-500 text-sm">
//               Coming soon: Team workload and recent activity
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Empty State */}
//       {boards.length === 0 && (
//         <div className="text-center py-20 bg-white rounded-3xl shadow mt-8">
//           <p className="text-2xl text-gray-400 mb-4">No projects yet</p>
//           <p className="text-gray-500 mb-8">
//             Create your first project to start managing tasks
//           </p>
//           <button
//             onClick={handleCreateBoard}
//             className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-medium hover:bg-blue-700"
//           >
//             Create First Project
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// pages/Dashboard/DashboardPage.js
import { useDashboardStats } from "../../features/board/hooks/useDashboardStats";
import {
  useBoards,
  useCreateBoard,
} from "../../features/board/hooks/useBoards";
import { useAuth } from "../../entities/user/model/hooks/useAuth";
import { toast } from "sonner";

export const DashboardPage = () => {
  const { data: boards = [], isLoading, error } = useBoards();

  const stats = useDashboardStats();
  const createBoardMutation = useCreateBoard();
  const { user } = useAuth();

  const handleCreateBoard = () => {
    const title = prompt("Enter Project Name:");
    if (!title || !title.trim()) return;

    createBoardMutation.mutate(title.trim());
  };

  if (stats.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Loading your workspace...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome back, {user?.email?.split("@")[0] || "User"} 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening across your projects
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Total Projects</p>
          <p className="text-5xl font-bold mt-3">{stats.totalProjects}</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Total Tasks</p>
          <p className="text-5xl font-bold mt-3 text-blue-600">
            {stats.totalTasks}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Ongoing Tasks</p>
          <p className="text-5xl font-bold mt-3 text-orange-600">
            {stats.ongoingTasks}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Completion Rate</p>
          <p className="text-5xl font-bold mt-3 text-green-600">
            {stats.completionRate}%
          </p>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Due This Week</p>
          <p className="text-4xl font-bold mt-3 text-red-600">
            {stats.dueThisWeek}
          </p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Overdue Tasks</p>
          <p className="text-4xl font-bold mt-3 text-red-600">
            {stats.overdueTasks}
          </p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow">
          <p className="text-sm text-gray-500">Completed Tasks</p>
          <p className="text-4xl font-bold mt-3 text-green-600">
            {stats.completedTasks}
          </p>
        </div>
      </div>

      {/* My Projects Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">My Projects</h2>
          <button
            onClick={handleCreateBoard}
            disabled={createBoardMutation.isPending}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-2xl font-medium flex items-center gap-2"
          >
            {createBoardMutation.isPending ? "Creating..." : "+ New Project"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {boards?.map(
            (
              board, // Note: you'll need to get boards from useBoards if needed
            ) => (
              <div
                key={board.id}
                onClick={() => (window.location.href = `/board/${board.id}`)}
                className="bg-white rounded-3xl shadow hover:shadow-2xl transition-all cursor-pointer overflow-hidden"
              >
                <div
                  className="h-40 flex items-end p-6"
                  style={{
                    backgroundColor: board.background_color || "#3b82f6",
                  }}
                >
                  <h3 className="text-white font-semibold text-2xl">
                    {board.title}
                  </h3>{" "}
                  {(() => {
                    const status = stats.getProjectStatus(board.id);
                    console.log(status);
                    return (
                      <span
                        className={`self-start px-3 py-1 rounded-full text-xs font-bold ${status.bg} ${status.color}`}
                      >
                        {status.label}
                      </span>
                    );
                  })()}
                </div>

                <div className="p-6">
                  <p className="text-sm text-gray-500">
                    Last updated:{" "}
                    {new Date(board.updated_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};
