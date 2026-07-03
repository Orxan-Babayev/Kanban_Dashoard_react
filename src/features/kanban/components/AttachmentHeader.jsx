import React, { useRef } from "react";
import { useUploadAttachment } from "../sub-features/attachments/useAttachments";
import { toast } from "sonner";
import { Loader2, Paperclip } from "lucide-react";

export const AttachmentHeader = ({ attachments, task }) => {
  const fileInputRef = useRef(null);
  const uploadAttachmentMutation = useUploadAttachment(task.id);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast("Faylin olcusu 10 mb cox ola bilmez");

      return;
    }
    console.log(file);
    uploadAttachmentMutation.mutate(file);
  };

  return (
    <div className="flex items-center justify-between mb-3  ">
      <div className="flex items-center gap-2 text-sm font-medium text-zinc-400  ">
        <Paperclip size={14} />
        <span> Fayllar {attachments?.length || 0} </span>
      </div>

      <input
        type="file"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <button
        onClick={() => fileInputRef.current.click()}
        disabled={uploadAttachmentMutation.isPending}
        className="text-[12px] bg-[#222326] border border-[#2e2e30] hover:bg-[#2c2d31] text-zinc-300 px-2.5 py-1 rounded transiiton-colors flex items-center gap-1.5 disabled:opacity-50 cursor-pointer  "
      >
        {uploadAttachmentMutation.isPending ? (
          <Loader2 size={12} className="animate-spin" />
        ) : (
          <Paperclip size={12} />
        )}
        Fayl Elave Et
      </button>
    </div>
  );
};
