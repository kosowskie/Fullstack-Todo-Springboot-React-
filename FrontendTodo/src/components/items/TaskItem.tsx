import React from "react";

import type {TaskResponse} from "@models/responses/TaskResponse";

import "@styles/items/TaskItemStyle.css";

type TaskItemProps = {
    task: TaskResponse;
};

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
    return (
        <button className="task-item">
            {task.name}
        </button>
    );
};

export default TaskItem;
