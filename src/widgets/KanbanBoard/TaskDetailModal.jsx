import React, { useRef } from "react";
import {
  useAttachment,
  useDeleteAttachment,
  useUploadAttachment,
} from "../../features/kanban/useAttachments";
import { FileText, Loader2, Paperclip, Trash2, X } from "lucide-react";
import { toast } from "sonner";

export function TaskDetailModal({ task, onClose }) {
  const fileInputRef = useRef(null);

  const { data: attachments, isLoading: isFileLoading } = useAttachment(
    task.id,
  );
  const uploadAttachmentMutation = useUploadAttachment(task.id);
  const deleteAttachmentMutation = useDeleteAttachment(task.id);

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in "
      onClick={onClose}
    >
      <div
        className="bg-[#151516] border border-[#2e2e30] rounded-xl p-6 max-w-2xl w-full text-zinc-200 shadow-2xl relative max-h-[90vh] overflow-y-auto "
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className=" absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 p-1 hover:bg-[#222326] rounded-md border border-transparent hover:border-[#2e2e30] transition-all cursor-pointer "
          onClick={onClose}
        >
          <X size={16} />
        </button>

        <div className="mb-2">
          <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold ">
            Task Detallar
          </span>
          <h2 className=" text-lg font-medium text-zinc-100 mt-1 mb-4  ">
            {" "}
            {task?.title || "Basliqsiz Tapsiriq "}{" "}
          </h2>
          <p className=" text-smctext-zinc-400 mb-6 leading-relaxed ">
            {" "}
            {task?.description || "Hec bir tesvir eave edilmeyib"}{" "}
          </p>
        </div>
        <div className="mt-6 border-t border-[#2e2e30] pt-4 ">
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
          {isFileLoading ? (
            <div className=" text-sm text-zinc-500 animate-pulse py-2 ">
              Fayllar yüklənir...
            </div>
          ) : (
            <div className="grid grid-col-2 gap-2 mt-2 ">
              {attachments?.map((file) => {
                const isImage = /\.(jpeg|jpg|gif|png|webp)$/i.test(
                  file.file_name,
                );

                console.log(file.file_url);

                return (
                  <div
                    className=" group relative flex items-center gap-2.5 bg-[#1c1c1e] border border-[#2e2e30] hover:border-zinc-700 p-2 rounded-md transition-all overflow-hidden "
                    key={file.id}
                  >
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
              })}
            </div>
          )}
          {!isFileLoading && attachments?.length === 0 && (
            <div className="text-center py-6 border border-dashed border-[#2e2e30] rounded-md text-[11px] text-zinc-500">
              Hələ heç bir sənəd əlavə edilməyib.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
