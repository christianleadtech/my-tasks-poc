import React from "react";
import { Task } from "../types";
import TaskBadges from "./TaskBadges";
import TaskActions from "./TaskActions";

type TaskItemProps = {
  task: Task;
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

const TaskItem: React.FC<TaskItemProps> = ({
  task,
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
  const createdDate = new Date(task.createdAt).toLocaleDateString();
  const completedDate = task.completedAt ? new Date(task.completedAt).toLocaleDateString() : "";
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: uiMode === "minimal" ? 6 : 12,
        padding: uiMode === "minimal" ? "6px 0" : "10px 0",
        borderBottom: "1px solid var(--gray-alpha-100)",
        fontSize: uiMode === "minimal" ? 15 : 16,
        position: "relative"
      }}
      {...(uiMode === "minimal" ? { title: `Created: ${createdDate}${task.completed && completedDate ? `\nCompleted: ${completedDate}` : ""}` } : {})}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        style={{ width: uiMode === "minimal" ? 16 : 18, height: uiMode === "minimal" ? 16 : 18 }}
      />
      {editingId === task.id ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={e => onEditText(e.target.value)}
            style={{ flex: 1, padding: 6, borderRadius: 6, border: "1px solid var(--gray-alpha-200)", fontSize: 15 }}
            autoFocus
            onKeyDown={e => {
              if (e.key === "Enter") onSaveEdit(task.id);
              if (e.key === "Escape") onStartEdit("", "");
            }}
          />
          <TaskActions
            editing
            onSave={() => onSaveEdit(task.id)}
            onCancel={() => onStartEdit("", "")}
            uiMode={uiMode}
          />
        </>
      ) : (
        <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <span style={{
            textDecoration: task.completed ? "line-through" : undefined,
            color: task.completed ? "#888" : undefined,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flex: 1,
            minWidth: 0
          }}>
            {task.text}
          </span>
          <TaskBadges task={task} uiMode={uiMode} />
        </span>
      )}
      <TaskActions
        onEdit={() => onStartEdit(task.id, task.text)}
        onDelete={() => onDelete(task.id)}
        uiMode={uiMode}
        disabled={editingId === task.id}
      />
    </li>
  );
};

export default TaskItem;
