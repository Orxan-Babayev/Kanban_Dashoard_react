import { useState } from "react";
import { UserPlus, Search } from "lucide-react";
import InviteModal from "./InviteModal";
import { useBoardMember } from "../../features/kanban/useBoardMember";
import { useUpdateMemberRole } from "../../features/kanban/useUpdateMemberRole";
import { useRemoveMember } from "../../features/kanban/useRemoveMember";
import { useSearchParams } from "react-router-dom";

function KanbanHeader({ boardId }) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const { data: members = [], isLoading, error } = useBoardMember(boardId);
  const { mutate: updateRole, isPending } = useUpdateMemberRole();
  const { mutate: removeMember, isPending: isRemoving } =
    useRemoveMember(boardId);
  const [searchParams, setSerchParams] = useSearchParams();
  console.log(searchParams);
  console.log(members);

  const searchTerm = searchParams.get("search") || "";
  const priorityFilter = searchParams.get("priority") || "all";
  const assigneeFilter = searchParams.get("assignee") || "all";
  console.log(assigneeFilter);

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    console.log(newParams);
    if (value && value !== "all") {
      newParams.set(key, value);
      console.log(newParams);
    } else {
      newParams.delete(key);
    }
    setSerchParams(newParams);
  };

  const handleRemove = (member) => {
    if (
      window.confirm(
        `${member.profiles?.full_name || member.profiles?.email} adlı istifadeçini silmek istediyinize əminsiniz?`,
      )
    ) {
      removeMember(member);
    }
  };

  if (isLoading) return <p>Yuklenir </p>;

  return (
    <div className="flex items-center justify-between mb-8">
      {" "}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Project Board</h1>
        <p className="text-sm text-gray-500">Komanda ilə birlikdə işləyin</p>
      </div>
      <div className="flex items-center gap-4">
        <ul>
          {members?.map((member) => {
            const uniqueKey = member.isInvitation
              ? member.id
              : member.profile_id;

            return (
              <div
                key={uniqueKey}
                className={member.isInvitation ? "opacity-50" : ""}
              >
                {/* Əgər profiles hələ də null-dursa, email-i və ya 'Yüklənir' göstər */}
                <span>{member.profiles.full_name}</span>
                {member.status === "pending" && (
                  <span className="badge-pending">Gözləmədə</span>
                )}
                <select
                  value={member.role}
                  onChange={(e) =>
                    updateRole({ member, newRole: e.target.value })
                  }
                  disabled={isPending || member.role == "owner"}
                  className={`border rounded p-1 text-sm ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <option value="owner" disabled={member.role !== "owner"}>
                    Owner
                  </option>
                  <option value="member">Member</option>
                  <option value="viewer">Viewer</option>
                </select>

                {member.role !== "owner" && (
                  <button
                    onClick={() => handleRemove(member)}
                    disabled={isRemoving}
                    className="text-red-500 hover:text-red-700 disabled:opacity-50"
                  >
                    {isRemoving ? "Silinir" : "Silir"}
                  </button>
                )}
              </div>
            );
          })}
        </ul>
        {/* Search Input */}
        <div className="flex gap-4">
          <div className="relative w-80">
            <Search className="absolute left-4 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Task və ya üzv axtar..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 text-sm"
              onChange={(e) => updateFilter("search", e.target.value)}
              value={searchTerm}
            />
          </div>
          <select
            onChange={(e) => updateFilter("priority", e.target.value)}
            className="px-3 py-2 rounded bg-gray-700 text-white cursor-pointer"
            value={priorityFilter}
          >
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            onChange={(e) => updateFilter("assignee", e.target.value)}
            className="px-3 py-2 rounded bg-gray-700 text-white cursor-pointer"
            value={assigneeFilter}
          >
            <option value="all"> Butun uzvler</option>
            {members.map((member) => (
              <option key={member.id} value={member.profiles.id}>
                {member.profiles.full_name}
              </option>
            ))}
          </select>
        </div>

        {/* Members Avatars */}
        {/* <BoardMembersList boardId={boardId} /> */}

        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-medium transition-all active:scale-95"
        >
          <UserPlus size={20} />
          <span>Dəvət et</span>
        </button>
      </div>
      <InviteModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        boardId={boardId}
      />
    </div>
  );
}

export default KanbanHeader;
