import React from "react";

type TaskActionsProps = {
  onEdit?: () => void;
  onDelete?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
  uiMode: "modern" | "minimal";
  editing?: boolean;
  disabled?: boolean;
};

const TaskActions: React.FC<TaskActionsProps> = ({
  onEdit,
  onDelete,
  onSave,
  onCancel,
  uiMode,
  editing = false,
  disabled = false,
}) => {
  if (editing) {
    return (
      <>
        <button
          onClick={onSave}
          style={{ marginLeft: 4, background: "var(--foreground)", color: "var(--background)", border: "none", borderRadius: 6, padding: uiMode === "minimal" ? "2px 6px" : "2px 10px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
        >
          {uiMode === "minimal" ? "💾" : "Save"}
        </button>
        <button
          onClick={onCancel}
          style={{ marginLeft: 2, background: "#ccc", color: "#222", border: "none", borderRadius: 6, padding: uiMode === "minimal" ? "2px 6px" : "2px 10px", fontSize: 14, cursor: "pointer" }}
        >
          {uiMode === "minimal" ? "✖️" : "Cancel"}
        </button>
      </>
    );
  }
  return (
    <div style={{ marginLeft: "auto", display: "flex", gap: uiMode === "minimal" ? 2 : 4 }}>
      <button
        onClick={onEdit}
        style={{
          background: uiMode === "minimal" ? "#eee" : "#eee",
          border: "none",
          borderRadius: 6,
          padding: uiMode === "minimal" ? "2px 6px" : "2px 10px",
          cursor: "pointer",
          fontSize: 14
        }}
        disabled={disabled}
        title="Edit"
      >
        {uiMode === "minimal" ? "✏️" : "Edit"}
      </button>
      <button
        onClick={onDelete}
        style={{
          background: uiMode === "minimal" ? "#ffdddd" : "#ffdddd",
          border: "none",
          borderRadius: 6,
          padding: uiMode === "minimal" ? "2px 6px" : "2px 10px",
          cursor: "pointer",
          fontSize: 14,
          color: "#b00"
        }}
        title="Delete"
      >
        {uiMode === "minimal" ? "🗑️" : "Delete"}
      </button>
    </div>
  );
};

export default TaskActions;
