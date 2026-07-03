import { useColumns, useCreateColumn } from "../hooks/useColumns";

export const useAddNewColumn = (boardId) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isTitle, setIsTitle] = useState("");
  const createColumnMutation = useCreateColumn(boardId);
  const { data: columns, isLoading } = useColumns(boardId);

  const handleSubmit = () => {
    if (!isTitle) return;
    const position = columns.length + 1;
    //   columns.map((column) => column.board_id === boardId).length + 1;

    //   columns.filter((column) => column.board_id === boardId).length + 1;

    const newColumn = {
      title: isTitle,
      board_id: boardId,
      position: position,
    };

    createColumnMutation.mutate(newColumn);
    setIsTitle("");
    setIsAdding(false);
  };

  const handleRemove = () => {
    setIsTitle("");
    setIsAdding(false);
  };

  const updateTitle = (value) => {
    setIsTitle(value);
  };

  const openForm = () => {
    setIsAdding(true);
  };

  return {
    isAdding,
    handleSubmit,
    handleRemove,
    isTitle,
    setIsAdding,
    setIsTitle,
    updateTitle,
    openForm,
  };
};
