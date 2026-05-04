import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useGetUser } from "../../entities/user/model/hooks/useGetUser";
import { boardapi } from "../../entities/board/api";
import { Link } from "react-router-dom";

function Home() {
  const { userId } = useGetUser();
  const {
    data: boards,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["boards"],
    queryFn: () => boardapi.getAllMyBoards(userId),
    enabled: !!userId,
  });
  console.log(boards);
  if (isLoading) return <div>Yüklənir...</div>;
  if (error) return <div>Xəta baş verdi: {error.message}</div>;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Layihələrim</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {boards?.map((board) => (
          <Link
            to={`/board/${board.id}/kanban`} // Klikləyəndə ID-ni URL-ə qoyur
            key={board.id}
            className="block p-6 rounded-xl shadow-md hover:scale-105 transition-transform"
            style={{
              backgroundColor: board.background_color || "#3b82f6",
              color: "white",
            }}
          >
            <h2 className="text-xl font-semibold">{board.title}</h2>
            <p className="opacity-80 mt-2">
              {board.description || "Təsvir yoxdur"}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
