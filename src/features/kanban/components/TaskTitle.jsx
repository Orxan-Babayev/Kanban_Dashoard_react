import React from "react";

export const TaskTitle = (task) => {
  return (
    <h4 className="font-medium text-gray-900 leading-snug mb-4 pr-6">
      {task.title}
    </h4>
  );
};
