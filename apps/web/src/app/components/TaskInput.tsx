import React from "react";

type TaskInputProps = {
  input: string;
  onInput: (value: string) => void;
  onAdd: () => void;
  disabled: boolean;
  uiMode: "modern" | "minimal";
};

const TaskInput: React.FC<TaskInputProps> = ({ input, onInput, onAdd, disabled, uiMode }) => (
  <form
    onSubmit={e => {
      e.preventDefault();
      onAdd();
    }}
    style={{ display: "flex", gap: 8, marginBottom: 24 }}
  >
    <input
      type="text"
      placeholder="Add a new task..."
      value={input}
      onChange={e => onInput(e.target.value)}
      style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid var(--gray-alpha-200)", fontSize: 16 }}
      disabled={disabled}
    />
    <button
      type="submit"
      style={{
        padding: uiMode === "minimal" ? "0 10px" : "0 18px",
        borderRadius: 8,
        border: "none",
        background: "var(--foreground)",
        color: "var(--background)",
        fontWeight: 600,
        fontSize: uiMode === "minimal" ? 18 : 16,
        cursor: "pointer",
        height: 44,
        width: uiMode === "minimal" ? 44 : undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
      disabled={disabled}
      aria-label="Add task"
      title="Add task"
    >
      {uiMode === "minimal" ? "＋" : "Add"}
    </button>
  </form>
);

export default TaskInput;
