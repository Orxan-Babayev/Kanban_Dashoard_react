import { FileText, Trash2 } from "lucide-react";
import { useDeleteAttachment } from "../sub-features/attachments/useAttachments";

export const AttachmentItem = ({ file, isImage, task }) => {
  const deleteAttachmentMutation = useDeleteAttachment(task.id);

  return (
    <div className=" group relative flex items-center gap-2.5 bg-[#1c1c1e] border border-[#2e2e30] hover:border-zinc-700 p-2 rounded-md transition-all overflow-hidden ">
      {isImage ? (
        <img
          src={file.file_url}
          alt={file.file_name}
          className="w-9 h-9 object-cover rounded bg-zinc-800 border border-[#2e2e30] "
        />
      ) : (
        <div className="w-9 h-9 flex items-center justify-center bg-[#222326] border border-[#2e22e30] rounded text-zinc-400 ">
          {" "}
          <FileText size={16} />{" "}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <a
          href={file.file_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-zinc-300 font-medium block truncate hover:underline hover:text-zinc-100 "
        >
          {file.file_name}{" "}
        </a>
        <span className=" text-[10px] text-zinc-500 block ">
          {" "}
          {file.file_size} KB{" "}
        </span>
      </div>
      <button
        onClick={() => {
          if (window.confirm("Bu fayli silmek isteyirsizmi?")) {
            deleteAttachmentMutation.mutate({
              attachmentId: file.id,
              fileUrl: file.file_url,
            });
          }
        }}
        disabled={deleteAttachmentMutation.isPending}
        className="opacity-0 group-hover:opacity-100 p-1.5 bg-[#222326] hover:bg-red-950 border border-[#2e2e30] hover:border-red-800 rounded text-zinc-400 hover:text-red-400 transition-all cursor-pointer disabled:opacity-50  "
        title="Fayli sil"
      >
        <Trash2 />
      </button>
    </div>
  );
};
