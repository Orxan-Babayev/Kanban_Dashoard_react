import { useAttachment } from "../sub-features/attachments/useAttachments";
import { AttachmentHeader } from "./AttachmentHeader";
import { AttachmentList } from "./AttachmentList";

export const AttachmentSection = ({ task }) => {
  const { data: attachments, isLoading: isFileLoading } = useAttachment(
    task.id,
  );

  return (
    <div className="mt-6 border-t border-[#2e2e30] pt-4 ">
      <AttachmentHeader attachments={attachments} task={task} />
      <AttachmentList
        isFileLoading={isFileLoading}
        attachments={attachments}
        task={task}
      />
      {!isFileLoading && attachments?.length === 0 && (
        <div className="text-center py-6 border border-dashed border-[#2e2e30] rounded-md text-[11px] text-zinc-500">
          Hələ heç bir sənəd əlavə edilməyib.
        </div>
      )}
    </div>
  );
};
