import React, { useEffect, useRef, useState } from "react";

import "@styles/items/AddTaskInputStyle.css";

type AddTaskInputProps = {
    onConfirm: (name: string) => void;
    onCancel: () => void;
};

const AddTaskInput: React.FC<AddTaskInputProps> = ({ onConfirm, onCancel }) => {
    const [value, setValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleConfirm = () => {
        if (value.trim()) onConfirm(value);
        else onCancel();
    };

    return (
        <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleConfirm}
            onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
            placeholder="Task name..."
            className="add-task-input"
        />
    );
};

export default AddTaskInput;