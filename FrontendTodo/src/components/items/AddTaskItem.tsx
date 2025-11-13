import React, { useState } from "react";

import AddTaskInput from "@items/AddTaskInput";

import "@styles/items/AddTaskItemStyle.css";

type AddTaskItemProps = {
    onAdd: (name: string) => void;
};

const AddTaskItem: React.FC<AddTaskItemProps> = ({ onAdd }) => {
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div className="add-task-wrapper">
            {isAdding ? (
                <AddTaskInput
                    onConfirm={(name) => {
                        if (name.trim()) onAdd(name);
                        setIsAdding(false);
                    }}
                    onCancel={() => setIsAdding(false)}
                />
            ) : (
                <button
                    className="add-task-button"
                    onClick={() => setIsAdding(true)}
                >
                    + Add Task
                </button>
            )}
        </div>
    );
};

export default AddTaskItem;
