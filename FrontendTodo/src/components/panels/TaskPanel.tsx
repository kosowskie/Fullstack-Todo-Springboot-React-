import React, { useEffect, useState } from "react";

import TaskService from "@services/TaskService";
import TaskItem from "@items/TaskItem";
import AddTaskItem from "@items/AddTaskItem";
import TaskDetailsPanel from "@panels/TaskDetailsPanel";
import type { TaskResponse } from "@models/responses/TaskResponse";

import "@styles/panels/TaskPanelStyle.css";

const TaskPanel: React.FC = () => {
    const [tasks, setTasks] = useState<TaskResponse[]>([]);
    const [selectedTask, setSelectedTask] = useState<TaskResponse | null>(null);

    useEffect(() => {
        (async () => {
            const data = await TaskService.retrieveAllTasks();
            setTasks(data);
        })();
    }, []);

    const handleAddTask = async (name: string) => {
        const newTask = await TaskService.addTask(name);
        if (newTask) {
            setTasks(prev => [...prev, newTask]);
        }
    };

    return (
        <div className="task-panel">
            <h1 className="task-panel-title">Fullstack Todo</h1>

            <div className="task-list">
                {tasks.length === 0 ? (
                    <p className="text-gray-400 text-center">No tasks</p>
                ) : (
                    tasks.map(task => (
                        <TaskItem
                            key={task.key}
                            task={task}
                            onClick={() => setSelectedTask(task)}
                        />
                    ))
                )}
            </div>

            <AddTaskItem onAdd={handleAddTask} />

            <TaskDetailsPanel
                task={selectedTask}
                onClose={() => setSelectedTask(null)}
                onDelete={() => console.log("placeholder delete")}
            />
        </div>
    );
};

export default TaskPanel;
