import { useState } from "react";
import { useCreateBoard } from "../../features/board/hooks/useBoards";

export const CreateBoardModal = ({ onClose, userId }) => {
  const [boardName, setBoardName] = useState("");
  const [boardDescription, setBoardDescription] = useState("");
  const { mutate: boardCreate, isLoading } = useCreateBoard();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!boardName) return;

    boardCreate({
      title: boardName,
      description: boardDescription,
      user_id: userId,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-xl w-96 shadow-2xl">
        <h2 className="text-xl font-bold text-white mb-4"> Yeni Lovhe Yarat</h2>
        <form onSubmit={handleSubmit}>
          <input
            value={boardName}
            onChange={(e) => setBoardName(e.target.value)}
            placeholder="Boardin adi"
            className="w-full p-2 rounded bg-gray-700 text-white mb-4 outline-none border border-gray-600 focus:border-blue-500"
          />
          <input
            value={boardDescription}
            onChange={(e) => setBoardDescription(e.target.value)}
            placeholder="Board decription"
            className="w-full p-2 rounded bg-gray-700 text-white mb-4 outline-none border border-gray-600 focus:border-blue-500"
          />
          <div></div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-400 hover:text-white"
            >
              Legv et
            </button>
            <button
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-500"
            >
              {isLoading ? "Yaradilir" : "Yarat"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
