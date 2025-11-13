import React, { useEffect, useRef, useState } from "react";
import "@styles/items/AddTaskInputStyle.css";

type AddTaskInputProps = {
    onConfirm: (name: string) => Promise<void>; // async
    onCancel: () => void;
};

const AddTaskInput: React.FC<AddTaskInputProps> = ({ onConfirm, onCancel }) => {
    const [value, setValue] = useState("");
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleConfirm = async () => {
        if (!value.trim() || loading) {
            if (!value.trim()) onCancel();
            return;
        }

        setLoading(true);
        try {
            await onConfirm(value);
        } finally {
            setLoading(false);
        }
    };

    return (
        <input
            ref={inputRef}
            value={value}
            disabled={loading}
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleConfirm}
            onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
            placeholder={loading ? "Adding..." : "Task name..."}
            className="add-task-input"
        />
    );
};

export default AddTaskInput;
