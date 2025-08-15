import React from "react";
import { Task } from "../types";
import TaskItem from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  uiMode: "modern" | "minimal";
  editingId: string | null;
  editText: string;
  orderBy: "created" | "completed";
  onToggle: (id: string) => void;
  onStartEdit: (id: string, text: string) => void;
  onSaveEdit: (id: string) => void;
  onEditText: (text: string) => void;
  onDelete: (id: string) => void;
};

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  uiMode,
  editingId,
  editText,
  orderBy,
  onToggle,
  onStartEdit,
  onSaveEdit,
  onEditText,
  onDelete,
}) => {
  if (tasks.length === 0) {
    return (
      <li style={{ color: "var(--gray-alpha-200)", textAlign: "center", marginTop: 24 }}>
        No tasks yet. Start by adding a new task!
      </li>
    );
  }
  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          uiMode={uiMode}
          editingId={editingId}
          editText={editText}
          orderBy={orderBy}
          onToggle={onToggle}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onEditText={onEditText}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

export default TaskList;
