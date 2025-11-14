import React from "react";
import type { TaskResponse } from "@models/responses/TaskResponse";

import "@styles/panels/TaskDetailsPanelStyle.css";

interface TaskDetailsProps {
    task: TaskResponse | null;
    onClose: () => void;
    onDelete: () => void;
}

const TaskDetailsPanel: React.FC<TaskDetailsProps> = ({ task, onClose, onDelete }) => {
    if (!task) return null;

    return (
        <div className="task-details-overlay">
            <div className="task-details-panel">
                <div className="task-details-header">
                    <h2 className="task-details-title">{task.name}</h2>
                    <button className="task-details-close" onClick={onClose}>Close</button>
                </div>

                <p className="task-details-description">
                    {task.description || "No description"}
                </p>

                <button className="task-details-delete" onClick={onDelete}>
                    Delete Task
                </button>
            </div>
        </div>
    );
};

export default TaskDetailsPanel;