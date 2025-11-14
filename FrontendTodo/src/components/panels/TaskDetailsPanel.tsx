import React, { useState, useEffect, useRef } from "react";
import type { TaskResponse } from "@models/responses/TaskResponse";
import TaskService from "@services/TaskService";

import "@styles/panels/TaskDetailsPanelStyle.css";

interface TaskDetailsProps {
    task: TaskResponse | null;
    onClose: () => void;
}

const MAX_NAME_LENGTH = 30;
const MAX_DESCRIPTION_LENGTH = 250;

const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) {
        return text;
    }
    return text.slice(0, maxLength) + '...';
};

const TaskDetailsPanel: React.FC<TaskDetailsProps> = ({ task, onClose }) => {
    const [isEditingName, setIsEditingName] = useState(false);
    const [isEditingDescription, setIsEditingDescription] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (task) {
            setName(task.name);
            setDescription(task.description || "");
        }
    }, [task]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    useEffect(() => {
        if (isEditingDescription) {
            const textarea = document.querySelector<HTMLTextAreaElement>('.task-details-description');
            if (textarea) {
                textarea.selectionStart = textarea.selectionEnd = textarea.value.length;
                textarea.focus();
            }
        }
        if (isEditingName) {
            const input = document.querySelector<HTMLInputElement>('.task-details-title');
            if (input) {
                input.focus();
                input.selectionStart = input.selectionEnd = input.value.length;
            }
        }
    }, [isEditingDescription, isEditingName]);

    const handleNameBlurOrEnter = () => {
        setIsEditingName(false);
        if (task && name !== task.name) {
            const updatedTask = { ...task, name };
            TaskService.updateTask(updatedTask).then(updated => {
                if (updated) {
                    setName(updated.name);
                }
            });
        }
    };

    const handleDescriptionBlurOrEnter = () => {
        setIsEditingDescription(false);
        if (task && description !== task.description) {
            const updatedTask = { ...task, description };
            TaskService.updateTask(updatedTask).then(updated => {
                if (updated) {
                    setDescription(updated.description || "");
                }
            });
        }
    };

    const handleKeyPressName = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleNameBlurOrEnter();
        }
    };

    const handleKeyPressDescription = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleDescriptionBlurOrEnter();
        }
    };

    const handleDelete = () => {
        if (task) {
            TaskService.deleteTask(task.key).then(() => onClose());
        }
    };

    if (!task) {
        return null;
    }

    return (
        <div className="task-details-overlay">
            <div className="task-details-panel" ref={panelRef}>
                <div className="task-details-header">
                    {isEditingName ? (
                        <input
                            className="task-details-title"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={handleNameBlurOrEnter}
                            onKeyDown={handleKeyPressName}
                        />
                    ) : (
                        <h2 className="task-details-title" onClick={() => setIsEditingName(true)} title="Click to edit">
                            {truncateText(name, MAX_NAME_LENGTH)}
                        </h2>
                    )}
                    <button className="task-details-close" onClick={onClose}>Close</button>
                </div>

                {isEditingDescription ? (
                    <textarea
                        className="task-details-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onBlur={handleDescriptionBlurOrEnter}
                        onKeyDown={handleKeyPressDescription}
                    />
                ) : (
                    <p className="task-details-description" onClick={() => setIsEditingDescription(true)} title="Click to edit">
                        {truncateText(description || "No description", MAX_DESCRIPTION_LENGTH)}
                    </p>
                )}

                <button className="task-details-delete" onClick={handleDelete}>
                    Delete Task
                </button>
            </div>
        </div>
    );
};

export default TaskDetailsPanel;
