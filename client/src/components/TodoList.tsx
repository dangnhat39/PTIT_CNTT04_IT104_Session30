import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import TaskForm from "./TaskForm";
import TaskFilter from "./TaskFilter";
import TaskList from "./TaskList";
import ButtonDelete from "./ButtonDelete";
import Loading from "./Loading";

type Todo = {
  id?: number;
  name: string;
  isCompled: boolean;
};

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:8080/Todo")
      .then(res => setTodos(res.data))
      .catch(error => console.log("ERROR:", error))
      .finally(() => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      });
  }, []);

  const handleAdd = (todo: Todo) => {
    axios
      .post("http://localhost:8080/Todo", todo)
      .then(res => setTodos(prev => [...prev, res.data]))
      .catch(error => console.log("ERROR:", error));
  };

  const handleDelete = (id?: number) => {
    if (!id) return;
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa công việc này?");
    if (!confirmDelete) return;
    axios
      .delete(`http://localhost:8080/Todo/${id}`)
      .then(() => setTodos(prev => prev.filter(t => t.id !== id)))
      .catch(error => console.log("ERROR:", error));
  };

  const handleToggle = (id?: number) => {
    if (!id) return;
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        const updated = { ...todo, isCompled: !todo.isCompled };
        axios
          .patch(`http://localhost:8080/Todo/${id}`, {
            isCompled: updated.isCompled,
          })
          .catch(error => console.log("ERROR:", error));
        return updated;
      }
      return todo;
    });
    setTodos(newTodos);
    const allDone =
      newTodos.length > 0 && newTodos.every(todo => todo.isCompled);
    if (allDone) {
      window.confirm("Hoàn thành công việc!");
    }
  };

  const handleEdit = (todo: Todo) => {
    setEditTodo(todo);
    setEditName(todo.name);
  };

  const handleChangeEdit = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditName(e.target.value);
  };

  const handleUpdate = () => {
    if (!editTodo) return;
    const check = editName.trim();
    if (!check) {
      alert("Tên công việc không được để trống!");
      return;
    }
    if (
      todos.some(
        t => t.id !== editTodo.id && t.name.toLowerCase() === check.toLowerCase()
      )
    ) {
      alert("Tên công việc đã tồn tại!");
      return;
    }
    const updated = { ...editTodo, name: check };
    axios
      .put(`http://localhost:8080/Todo/${editTodo.id}`, updated)
      .then(res => {
        setTodos(prev =>
          prev.map(t => (t.id === editTodo.id ? res.data : t))
        );
        setEditTodo(null);
        setEditName("");
      })
      .catch(error => console.log("ERROR:", error));
  };

  return (
    <div style={{ width: "400px", margin: "20px auto" }}>
      <Header />
      <TaskForm handleAdd={handleAdd} />
      <TaskFilter />
      {loading ? (
        <Loading />
      ) : (
        <TaskList
          todos={todos}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onEdit={handleEdit}
        />
      )}
      <ButtonDelete />

      {editTodo && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ background: "white", padding: "20px", width: "300px" }}>
            <h3>Sửa công việc</h3>
            <input
              type="text"
              value={editName}
              onChange={handleChangeEdit}
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <div style={{ textAlign: "right" }}>
              <button
                style={{ marginRight: "10px" }}
                onClick={() => setEditTodo(null)}
              >
                Hủy
              </button>
              <button onClick={handleUpdate}>Cập nhật</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}