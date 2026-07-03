import React from "react";
import { useRemoveMember, useUpdateMemberRole } from "../";
import { UserMinus, UserPlus } from "lucide-react";

export const BoardHeader = ({
  boardId,
  members,
  board,
  isBoardLoading,
  isMemberLoading,
  onClickInvite,
}) => {
  const { mutate: removeMember, isPending: isRemoving } =
    useRemoveMember(boardId);
  const { mutate: updateRole, isPending: isUpdating } =
    useUpdateMemberRole(boardId);

  const handleRemove = (member) => {
    if (
      window.confirm(
        `${member.profiles?.full_name || member.profiles?.email} adlı istifadeçini silmek istediyinize əminsiniz?`,
      )
    ) {
      removeMember({ member, board });
    }
  };

  if (isBoardLoading || isMemberLoading) {
    return <div className="h-16 bg-gray-100 animate-pulse rounded-xl mb-6" />;
  }

  return (
    <div className="flex items-center justify-between  mb-8 pt-6 px-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          {" "}
          {board?.title}
        </h1>
        <p className="text-sm text-gray-500">Komanda ilə birlikdə işləyin</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          {members?.map((member) => {
            const uniqueKey = member.isInvitation
              ? member.id
              : member.profile_id;

            return (
              <div key={uniqueKey} className="flex items-center gap-2">
                {/* Əgər profiles hələ də null-dursa, email-i və ya 'Yüklənir' göstər */}
                <div className="w-9 h-9 rounded-full bg-zinc-700 border border-zinc-600 flex items-center justify-center text-white  text-sm overflow-hidden ">
                  {member?.avatar_url ? (
                    <img
                      src={member?.avatar_url}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    member?.profiles?.email.charAt(0).toUpperCase() || "U"
                  )}
                </div>

                {member.status !== "pending" && (
                  <select
                    value={member.role}
                    onChange={(e) =>
                      updateRole({ member, newRole: e.target.value, board })
                    }
                    disabled={isUpdating || member.role === "owner"}
                    className={`text-sm border rounded px-2 py-1 ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <option value="owner" disabled={member.role !== "owner"}>
                      Owner
                    </option>
                    <option value="member">Member</option>
                    <option value="viewer">Viewer</option>
                  </select>
                )}

                {member.role !== "owner" && (
                  <UserMinus
                    size={18}
                    onClick={() => handleRemove(member)}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  />
                )}
              </div>
            );
          })}
        </div>
        <button
          onClick={onClickInvite}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-medium transition-all active:scale-95"
        >
          <UserPlus size={20} />
          <span>Dəvət et</span>
        </button>{" "}
      </div>
    </div>
  );
};
