import React from "react";
import type { TaskResponse } from "@models/responses/TaskResponse";

import "@styles/items/TaskItemStyle.css";

interface TaskItemProps {
    task: TaskResponse;
    onClick: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onClick }) => {
    return (
        <button className="task-item" onClick={onClick}>
            {task.name}
        </button>
    );
};

export default TaskItem;