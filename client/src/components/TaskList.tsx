import React from "react";
import TaskItem from "./TaskItem";

type Todo = {
  id?: number;
  name: string;
  isCompled: boolean;
};

type Props = {
  todos: Todo[];
  onDelete: (id?: number) => void;
  onToggle: (id?: number) => void;
  onEdit: (todo: Todo) => void;
};

export default function TaskList({ todos, onDelete, onToggle, onEdit }: Props) {
  return (
    <>
      {todos.map(todo => (
        <TaskItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </>
  );
}