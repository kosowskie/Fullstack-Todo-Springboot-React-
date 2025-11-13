import axios from 'axios';

import type {TaskResponse} from "@models/responses/TaskResponse";
import {API_URL, ROUTES} from "@constants/constants";

class TaskService {
    async retrieveAllTasks():Promise<TaskResponse[]> {
        let tasks: TaskResponse[] | PromiseLike<TaskResponse[]> = [];

        try {
            const response = await axios.get<TaskResponse[]>(API_URL + ROUTES.TASKS);
            tasks = response.data;
        } catch (err) {
            console.error(err);
        }

        return tasks;
    }

    async addTask(name: string, description: string = ""): Promise<TaskResponse | null> {
        try {
            const response = await axios.post<TaskResponse>(API_URL + ROUTES.TASKS, { name, description });
            return response.data;
        } catch (err) {
            console.error(err);
            return null;
        }
    }
}

export default new TaskService();