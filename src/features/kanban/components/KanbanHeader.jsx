import { UserPlus, Search } from "lucide-react";
import { InviteModal } from "../../board";
import { useKanbanFilter } from "../hooks/useKanbanFilter";

function KanbanHeader({ members, isMemberLoading }) {
  const { searchTerm, priorityFilter, assigneeFilter, updateFilter } =
    useKanbanFilter();

  if (isMemberLoading) return <p>Yuklenir </p>;

  return (
    <div className="flex items-center justify-between mb-8">
      {/* Search Input */}
      <div className="flex items-center gap-4">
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
          {members?.map((member) => (
            <option key={member.id} value={member.profiles.id}>
              {member.profiles.full_name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default KanbanHeader;
