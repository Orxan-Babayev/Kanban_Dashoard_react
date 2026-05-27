import React, { useMemo, useState } from "react";
import { useKanban } from "../../features/kanban/useKanban";
import {
  DndContext,
  closestCorners,
  PointerSensor, // 1. Sensorları import edin
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Column from "./Column";
import CreateTaskModal from "./CreateTaskModal";
import EditTaskModal from "./EditTaskModal";
import KanbanHeader from "./KanbanHeader";
import { useColumns } from "../../features/kanban/useColumns";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import AddNewColumn from "./AddNewColumn";
import Comments from "./Comments";
import { TaskDetailModal } from "./TaskDetailModal";

const KanbanBoard = ({ boardId }) => {
  const { tasks, isLoading, updateTaskStatus } = useKanban(boardId);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState("");
  const { data: columns, isLoading: columnsLoading } = useColumns(boardId);
  const [searchParams] = useSearchParams();
  const [openComment, setOpenComment] = useState(false);
  const [taskComment, setTaskComment] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const search = searchParams.get("search")?.toLowerCase() || "";
  const priority = searchParams.get("priority") || "all";
  const assignee = searchParams.get("assignee") || "all";

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(search);
      const matchesPriority = priority === "all" || task.priority === priority;
      const matchesAssignee =
        assignee === "all" || task.assignee_id === assignee;
      console.log(task.assignee === assignee, task.assignee, assignee);
      return matchesSearch && matchesPriority && matchesAssignee;
    });
  }, [tasks, search, priority, assignee]);

  const openCreateModal = (columnId) => {
    setSelectedColumn(columnId);
    setIsModalOpen(true);
  };

  // 2. Sensoru konfiqurasiya edin
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 15, // Kartı 8 piksel tərpətməsəniz, sürütləmə başlamayacaq (klik işləyəcək)
      },
    }),
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    console.log(active, over);
    const taskId = active.id;
    const overId = over.id;

    const isOverColumn = columns.some((col) => col.id === overId);

    let newColumnId;
    if (isOverColumn) {
      newColumnId = overId;
    } else {
      // Əgər bir taskın üzərinə buraxılıbsa, həmin taskın column_id-sini götürürük
      const overTask = tasks.find((t) => t.id === overId);
      newColumnId = overTask ? overTask.column_id : null;
    }

    if (newColumnId) {
      // updateTaskStatus funksiyasını bazada column_id-ni dəyişəcək şəkildə yeniləmiş olmalısan
      updateTaskStatus({ taskId, newColumnId });
    }
  };

  const openEditModal = (task) => {
    setTaskToEdit(task);
    setIsEditModalOpen(true);
  };

  const openCommentModal = (task) => {
    setOpenComment(true);
    setTaskComment(task);
  };

  if (isLoading || columnsLoading) return <div>Loading Kanban</div>;

  return (
    <div className="p-6 bg-[#fbfcfd] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Project Board</h1>
      </div>

      <KanbanHeader boardId={boardId} />

      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        {
          <div className="flex gap-6 overflow-x-auto pb-8">
            {columns.map((column) => (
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
                onOpenTaskDetail={setSelectedTask}
              />
            ))}
            <AddNewColumn boardId={boardId} />
          </div>
        }
      </DndContext>

      <Comments
        isOpen={openComment}
        taskId={taskComment}
        onClose={() => setOpenComment(false)}
      />

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        columnId={selectedColumn}
        boardId={boardId}
      />

      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={taskToEdit}
      />

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
};

export default KanbanBoard;
