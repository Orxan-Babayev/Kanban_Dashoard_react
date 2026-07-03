import { useKanban } from "../hooks/useKanban";
import {
  DndContext,
  closestCorners,
  PointerSensor, // 1. Sensorları import edin
} from "@dnd-kit/core";
import Column from "../sub-features/column/components/Column";
import CreateTaskModal from "./CreateTaskModal";
import EditTaskModal from "./EditTaskModal";
import KanbanHeader from "./KanbanHeader";
import { useColumns } from "../sub-features/column/hooks/useColumns";
import { useOutletContext } from "react-router-dom";
import { Plus } from "lucide-react";
import AddNewColumn from "../sub-features/column/components/AddNewColumn";
import Comments from "../sub-features/comments/components/Comments";
import { TaskDetailModal } from "./TaskDetailModal";
import { useKanbanFilter } from "../hooks/useKanbanFilter";
import { useKanbanDnD } from "../hooks/useKanbanDnD";
import { useKanbanModals } from "../hooks/useKanbanModals";

const KanbanBoard = ({ boardId }) => {
  const { tasks, isLoading, updateTaskStatus } = useKanban(boardId);
  const { data: columns, isLoading: columnsLoading } = useColumns(boardId);
  const { filteredTasks } = useKanbanFilter(tasks);
  const { members, isMemberLoading } = useOutletContext();
  const { sensors, handleDragEnd } = useKanbanDnD(
    columns,
    tasks,
    updateTaskStatus,
  );
  const {
    closeCreateModal,
    closeEditModal,
    closeCommentModal,
    closeTaskDetailModal,
    openComment,
    taskComment,
    isModalOpen,
    selectedColumn,
    isEditModalOpen,
    taskToEdit,
    selectedTask,
    openCreateModal,
    openEditModal,
    openCommentModal,
    openTaskDetailModal,
  } = useKanbanModals();

  if (isLoading || columnsLoading) return <div>Loading Kanban</div>;

  return (
    <div className="p-6 bg-[#fbfcfd] min-h-screen">
      <KanbanHeader members={members} isMemberLoading={isMemberLoading} />

      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        {
          <div className="flex gap-6 overflow-x-auto pb-8">
            {columns?.map((column) => (
              <Column
                key={column.id}
                id={column.id}
                title={column.title}
                tasks={filteredTasks.filter(
                  (task) => task.column_id === column.id,
                )}
                boardId={boardId}
                onAddTask={openCreateModal}
                onEditTask={openEditModal}
                onOpenComment={openCommentModal}
                onOpenTaskDetail={openTaskDetailModal}
              />
            ))}
            <AddNewColumn boardId={boardId} />
          </div>
        }
      </DndContext>

      <Comments
        isOpen={openComment}
        taskId={taskComment}
        onClose={closeCommentModal}
      />

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={closeCreateModal}
        columnId={selectedColumn}
        boardId={boardId}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        task={taskToEdit}
      />

      {selectedTask && (
        <TaskDetailModal task={selectedTask} onClose={closeTaskDetailModal} />
      )}
    </div>
  );
};

export default KanbanBoard;
