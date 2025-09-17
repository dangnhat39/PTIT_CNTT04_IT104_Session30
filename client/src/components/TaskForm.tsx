import React, { useState } from "react";
import axios from "axios";

type Todo = {
  id?: number;
  name: string;
  isCompled: boolean;
};

type Props = {
  handleAdd: (todo: Todo) => void;
};

export default function TaskForm({ handleAdd }: Props) {
  const [title, setTitle] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const check = title.trim();
  if (!check) return;

  handleAdd({ name: check, isCompled: false }); // chỉ gọi props
  setTitle("");
};

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={title}
        onChange={handleChange}
        placeholder="Nhập tên công việc"
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />
      <button
        style={{ width: "100%", padding: "8px", background: "blue", color: "white", border: "none" }}
      >
        Thêm công việc
      </button>
    </form>
  );
}
