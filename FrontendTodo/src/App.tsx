import { useEffect, useState } from "react";
import TaskService from "./components/services/TaskService";
import type { TaskResponse } from "./components/models/responses/TaskResponse";

function App() {
    const [tasks, setTasks] = useState<TaskResponse[]>([]);

    useEffect(() => {
        const fetchTasks = async () => {
            const data = await TaskService.retrieveAllTasks();
            setTasks(data);
        };

        fetchTasks();
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <h1>Task description</h1>
            {tasks.length === 0 ? (
                <p>No tasks</p>
            ) : (
                <ul>
                    {tasks.map(task => (
                        <li key={task.key}>
                            <strong>{task.name}</strong> — {task.description}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;
