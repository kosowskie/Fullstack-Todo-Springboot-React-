import React, { useState } from "react";
import AddTaskInput from "@items/AddTaskInput";

import "@styles/items/AddTaskItemStyle.css";

type AddTaskItemProps = {
    onAdd: (name: string) => Promise<void>;
};

const AddTaskItem: React.FC<AddTaskItemProps> = ({ onAdd }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAdd = async (name: string) => {
        if (loading) return;
        setLoading(true);import React, { useEffect, useRef, useState } from "react";

        type AddTaskItemProps = {
            onAdd: (name: string) => void; // <- ważne, musi być string
        };

        const AddTaskItem: React.FC<AddTaskItemProps> = ({ onAdd }) => {
            const [value, setValue] = useState("");
            const inputRef = useRef<HTMLInputElement>(null);

            useEffect(() => {
                inputRef.current?.focus();
            }, []);

            const handleConfirm = () => {
                if (value.trim()) onAdd(value); // wywołanie z argumentem
            };

            return (
                <input
                    ref={inputRef}
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    onBlur={handleConfirm}
                    onKeyDown={e => e.key === "Enter" && handleConfirm()}
                    placeholder="Task name..."
                />
            );
        };

        export default AddTaskItem;

        try {
            await onAdd(name);
        } finally {
            setLoading(false);
            setIsAdding(false);
        }
    };

    return (
        <div className="add-task-wrapper">
            {isAdding ? (
                <AddTaskInput
                    onConfirm={handleAdd}
                    onCancel={() => !loading && setIsAdding(false)}
                />
            ) : (
                <button
                    className="add-task-button"
                    onClick={() => setIsAdding(true)}
                    disabled={loading}
                >
                    {loading ? "Adding..." : "+ Add Task"}
                </button>
            )}
        </div>
    );
};

export default AddTaskItem;
