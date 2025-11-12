import axios from 'axios';

import type {TaskResponse} from "@models/responses/TaskResponse";
import {API_URL, ROUTES} from "@constants/constants";

class TaskService {
    // for now when we don't have a backend and database store tasks locally on frontend
    private localTasks: TaskResponse[] = [];

    async retrieveAllTasks():Promise<TaskResponse[]> {
        let tasks: TaskResponse[] | PromiseLike<TaskResponse[]> = [];

        try {
            const response = await axios.get<TaskResponse[]>(API_URL + ROUTES.TASKS);
            tasks = response.data;
        }
        catch (err)
        {
            console.error(err);
        }

        return tasks;
    }

    //adding only local task - non backend
    addTask(name: string): TaskResponse {
        const newTask: TaskResponse = {
            key: crypto.randomUUID(),
            name,
            description: "",
        };

        this.localTasks.push(newTask);
        return newTask;
    }
}

export default new TaskService();