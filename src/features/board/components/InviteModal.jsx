import { useState } from "react";
import { X, UserPlus, Mail } from "lucide-react";
import { useInviteToBoard } from "../hooks/useInviteToBoard";
import { boardApi } from "../";
import { useQuery } from "@tanstack/react-query";

function InviteModal({ isOpen, onClose, boardId }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const inviteMutation = useInviteToBoard();
  const { data: board = {}, isLoading } = useQuery({
    queryKey: ["board", boardId],
    queryFn: () => boardApi.getBoardById(boardId),
  });

  const handleInvite = () => {
    if (!email.trim()) return;

    inviteMutation.mutate(
      {
        boardId,
        board,
        email: email.trim(),
        role,
      },
      {
        onSuccess: () => {
          setEmail("");
          // Modalı bağlamadan əvvəl kiçik uğur mesajı göstərə bilərsən
          alert("Dəvət uğurla göndərildi!");
          onClose();
        },
      },
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center px-6 py-5 border-b">
          <div className="flex items-center gap-3">
            <UserPlus size={24} className="text-blue-600" />
            <h2 className="text-xl font-semibold">Board-a Dəvət Et</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email ünvanı
            </label>
            <div className="relative">
              <Mail
                className="absolute left-4 top-3.5 text-gray-400"
                size={20}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="istifadeci@example.com"
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Rol
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 bg-white"
            >
              <option value="member">Member — Board-da işləyə bilər</option>
              <option value="viewer">Viewer — Yalnız baxa bilər</option>
            </select>
          </div>
          <button
            onClick={handleInvite}
            disabled={!email.trim() || inviteMutation.isPending}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-2xl font-medium transition"
          >
            {inviteMutation.isPending ? "Dəvət göndərilir..." : "Dəvət Göndər"}
          </button>

          <p className="text-xs text-gray-500 text-center">
            Qeydiyyatdan keçməmiş email də dəvət edə bilərsiniz.
            <br />
            Qeydiyyatdan keçəndə avtomatik board-a əlavə olunacaq.
          </p>
        </div>
      </div>
    </div>
  );
}

export default InviteModal;
