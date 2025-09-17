import React from "react";

type Todo = {
  id?: number;
  name: string;
  isCompled: boolean;
};

type Props = {
  todo: Todo;
  onDelete: (id?: number) => void;
  onToggle: (id?: number) => void;
  onEdit: (todo: Todo) => void;
};

export default function TaskItem({ todo, onDelete, onToggle, onEdit }: Props) {
  const handleDelete = () => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (!confirmDelete) return;
    onDelete(todo.id);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        border: "1px solid #ddd",
        padding: "6px",
        marginBottom: "8px",
      }}
    >
      <div>
        <input
          type="checkbox"
          checked={todo.isCompled}
          onChange={() => onToggle(todo.id)}
        />
        <span
          style={{
            marginLeft: "8px",
            textDecoration: todo.isCompled ? "line-through" : "none",
          }}
        >
          {todo.name}
        </span>
      </div>
      <div>
        <button style={{ marginRight: "5px" }} onClick={() => onEdit(todo)}>
          Sửa
        </button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
}
