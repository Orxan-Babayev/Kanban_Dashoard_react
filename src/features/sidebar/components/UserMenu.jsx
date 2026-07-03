import { LogOut } from "lucide-react";

export const UserMenu = ({
  avatarUrl,
  email,
  isPending,
  onClick,
  fullName,
}) => {
  return (
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white font-medium text-sm overflow-hidden ">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            email?.charAt(0).toUpperCase() || "U"
          )}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-medium text-zinc-200 truncate">
            {fullName}
          </span>
          <span className="text-xs text-zinc-500 truncate"> {email} </span>
        </div>
      </div>
      <button
        disabled={isPending}
        onClick={onClick}
        className="p-1.5 rounded-md hover:bg-zinc-800 hover:text-red-400 transition-colors duration-200"
      >
        <LogOut size={16} />
      </button>
    </div>
  );
};
