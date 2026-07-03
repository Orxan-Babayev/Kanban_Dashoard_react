export const SidebarItem = ({ icon, label, isActive, onClick, badge }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? "bg-zinc-800 text-white font-semibold " : "hover:bg-zinc-800/50 hover:text-zinc-200"} `}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span> {label} </span>
      </div>
      {badge}
    </button>
  );
};
