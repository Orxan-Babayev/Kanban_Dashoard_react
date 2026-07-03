import { PointerSensor, useSensor, useSensors } from "@dnd-kit/core";

export const useKanbanDnD = (columns, tasks, updateTaskStatus) => {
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
  return { sensors, handleDragEnd };
};
