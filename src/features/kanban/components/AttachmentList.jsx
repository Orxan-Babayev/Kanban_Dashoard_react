import React from "react";
import { AttachmentItem } from "./AttachmentItem";

export const AttachmentList = ({ isFileLoading, attachments, task }) => {
  if (isFileLoading)
    return (
      <div className=" text-sm text-zinc-500 animate-pulse py-2 ">
        Fayllar yüklənir...
      </div>
    );

  return (
    <div className="grid grid-col-2 gap-2 mt-2 ">
      {attachments?.map((file) => {
        const isImage = /\.(jpeg|jpg|gif|png|webp)$/i.test(file.file_name);

        console.log(file.file_url);
        return (
          <AttachmentItem
            key={file.id}
            isImage={isImage}
            file={file}
            task={task}
          />
        );
      })}
    </div>
  );
};
