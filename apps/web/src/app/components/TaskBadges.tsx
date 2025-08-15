import React from "react";
import { Task } from "../types";

type TaskBadgesProps = {
  task: Task;
  uiMode: "modern" | "minimal";
};

const TaskBadges: React.FC<TaskBadgesProps> = ({ task, uiMode }) => {
  if (uiMode !== "modern") return null;
  // Format date as DD/MM/YY
  const created = new Date(task.createdAt);
  const createdDay = created.getDate().toString().padStart(2, '0');
  const createdMonth = (created.getMonth() + 1).toString().padStart(2, '0');
  const createdYear = created.getFullYear().toString().slice(-2);
  const createdShort = `${createdDay}/${createdMonth}/${createdYear}`;
  let completedShort = "";
  let completedDateObj = null;
  if (task.completed && task.completedAt) {
    completedDateObj = new Date(task.completedAt);
    const completedDay = completedDateObj.getDate().toString().padStart(2, '0');
    const completedMonth = (completedDateObj.getMonth() + 1).toString().padStart(2, '0');
    const completedYear = completedDateObj.getFullYear().toString().slice(-2);
    completedShort = `${completedDay}/${completedMonth}/${completedYear}`;
  }
  return (
    <>
      <span
        style={{
          background: "#e0e7ef",
          color: "#2a3a4d",
          borderRadius: 8,
          padding: "1px 0",
          fontSize: 11,
          fontWeight: 500,
          marginLeft: 8,
          width: 100,
          minWidth: 100,
          maxWidth: 100,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          textTransform: "capitalize",
          letterSpacing: 0.2,
          boxSizing: "border-box"
        }}
        title={created.toLocaleString()}
      >
        Created {createdShort}
      </span>
      <span
        style={{
          background: task.completed ? "#d1fae5" : "transparent",
          color: task.completed ? "#065f46" : "transparent",
          borderRadius: 8,
          padding: "1px 0",
          fontSize: 11,
          fontWeight: 500,
          marginLeft: 8,
          width: 110,
          minWidth: 110,
          maxWidth: 110,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          textTransform: "capitalize",
          letterSpacing: 0.2,
          boxSizing: "border-box"
        }}
        title={task.completed && completedDateObj ? completedDateObj.toLocaleString() : ""}
      >
        {task.completed ? `Done ${completedShort}` : "\u00A0"}
      </span>
    </>
  );
};

export default TaskBadges;
