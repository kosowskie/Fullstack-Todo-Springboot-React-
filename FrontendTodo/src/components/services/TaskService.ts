import axios from 'axios';
import type {TaskResponse} from "../models/responses/TaskResponse.ts";
import {API_URL, ROUTES} from "../constants/constants.ts";

class TaskService {
    // SELECT ALL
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
}

export default new TaskService()