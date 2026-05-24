import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  AlignLeft,
  ImageIcon,
  Palette,
  Save,
  Trash2,
  Type,
  X,
} from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import {
  useBoard,
  useDeleteBoard,
  useUpdateBoard,
} from "../../features/board/hooks/useBoards";
import { useNavigate } from "react-router-dom";

const colors = [
  "bg-blue-500",
  "bg-purple-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-rose-500",
  "bg-slate-700",
];

const updateBoardSchema = z.object({
  title: z.string().min(3, "Basliq minimum 3 simvol olmalidir").max(200),
  description: z.string().min(3, "Basliq minimum 3 simvol olmalidir").max(300),
  background_color: z.string().optional(),
});

function SettingModal({ isOpen, onClose, boardId }) {
  const updateBoardMutation = useUpdateBoard(boardId);
  const { data: board, isLoading, error } = useBoard(boardId);
  const deleteBoardMutation = useDeleteBoard();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(updateBoardSchema),
    defaultValues: {
      title: "",
      description: "",
      background_color: "",
    },
  });

  const selectedColor = watch("background_color");

  useEffect(() => {
    if (board) {
      reset({
        title: board.title || "",
        description: board.description || "",
        background_color: board.background_color || "",
      });
    }
  }, [board, reset]);

  const onSubmit = (data) => {
    updateBoardMutation.mutate(data, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  const onDelete = () => {
    if (window.confirm("Board silmek isteyirsiz")) {
      deleteBoardMutation.mutate(boardId, {
        onSuccess: () => {
          onClose();
          navigate("/home");
        },
      });
    }
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 ">
      <div className="fixed right-0 inset-y-0 w-full max-w-md bg-white shadow-2x1 transition-transform duration-300  translate-x-0 flex flex-col z-50 ">
        <div className="flex justify-between items-center p-5 border-b shrink-0 ">
          <h2 className="text-xl font-semibold text-gray-900">
            Board Settings
          </h2>
          <button
            className="text-gray-500 hover:text-gray-700 transition"
            onClick={onClose}
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 flex flex-col custom-scrollbar">
          <form
            className="flex flex-col gap-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5">
                  <Type size={16} className="text-slate-400" /> Board Title
                </label>
                <input
                  {...register("title")}
                  disabled={isLoading}
                  type="text"
                  placeholder="Dashboard"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm shadow-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
                {errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium  text-slate-700 mb-1.5">
                  <AlignLeft size={16} className="text-slate-400" /> Description
                </label>
                <textarea
                  {...register("description")}
                  disabled={isLoading}
                  rows={4}
                  placeholder="Add a brief overview of this project"
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm shadow-sm transition-all focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                ></textarea>
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                  <Palette size={16} className="text-slate-400 " /> Board Theme
                </label>
                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      disabled={isLoading}
                      onClick={() => setValue("background_color", color)}
                      key={color}
                      type="button"
                      className={`h-9 w-9 rounded-full ${color} flex items-center justify-center transition-all hover:scale-110 active:scale-90 shadow-sm ${selectedColor === color ? "ring-2 ring-green-600 ring-offset-2" : ""} `}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="mt-4 flex items-center justify-center gap-2 w-full rounded-lg bg-blue-600 py-3  text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 active:scale-95"
              disabled={
                isSubmitting || isLoading || updateBoardMutation.isPending
              }
            >
              <Save size={18} />{" "}
              {isSubmitting || updateBoardMutation.isPending
                ? "Saving"
                : "Save Changes"}
            </button>
          </form>
          <div className="my-10 border-t border-slate-100 relative text-center">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 text-xs text-slate-400 uppercase tracking-widest font-medium">
              Critical Actions
            </span>
          </div>
        </div>
        <div className="mt-auto rounded-xl border border-red-100 bg-red-50/50 p-5 space-y-4 shrink-0">
          <div className="flex items-start gap-3 ">
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h3 className="font-bold text-red-800 text-sm ">
                Delete this board
              </h3>
              <p className="text-xs text-red-600/80 mt-1 leading-relaxed">
                Once you delete a board, there is no going back
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={deleteBoardMutation.isPending}
            className="group flex items-center justify-center gap-2 w-full rounded-lg border-2 border-red-200 bg-white py-2.5 text-sm font-bold text-red-600  transition-all hover:bg-red-600 hover:text-white hover:border-red-600 active:scale-95 shadow-sm "
            onClick={() => onDelete()}
          >
            <Trash2 size={18} className="group-hover:animate-bounce" />{" "}
            {deleteBoardMutation.isPending ? "Deleting" : "Delete Board "}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingModal;
