import React from "react";

export const NotificationButton = ({
  onClick,
  children,
  disabled = false,
  variant,
}) => {
  const style = {
    ghost:
      "text-xs text-blue-400 hover:text-blue-300 transition-colors disabled:opacity-50 cursor-pointer",
    exit: "text-zinc-500 hover:text-white cursor-pointer px-1.5 py-0.5 rounded hover:bg-zinc-800 transition-colors",
    secondary:
      "mt-2 w-full py-2 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/40 texts-xs text-zinc-400 hover:text-zinc-200 font-medium rounded-lg transition-all disabled:opacity-50 cursor-pointer ",
    primary:
      "bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer shadow-sm",
    danger:
      "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer border border-zinc-700/50",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={style[variant] ?? ""}
    >
      {children}
    </button>
  );
};
