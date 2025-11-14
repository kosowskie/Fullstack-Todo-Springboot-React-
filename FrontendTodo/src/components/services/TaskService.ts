import axios from 'axios';

import type { TaskResponse } from '@models/responses/TaskResponse';
import { API_URL, ROUTES } from '@constants/constants';
import * as React from "react";

class TaskService {
    async retrieveAllTasks(): Promise<TaskResponse[]> {
        try {
            const response = await axios.get<TaskResponse[]>(API_URL + ROUTES.TASKS);
            return response.data;
        } catch (err) {
            console.error(err);
            return [];
        }
    }

    async addTask(name: string, description: string = ''): Promise<TaskResponse | null> {
        try {
            const response = await axios.post<TaskResponse>(API_URL + ROUTES.TASKS, { name, description });
            return response.data;
        } catch (err) {
            console.error(err);
            return null;
        }
    }

    async updateTask(task: TaskResponse): Promise<TaskResponse | null> {
        try {
            const response = await axios.put<TaskResponse>(`${API_URL}${ROUTES.TASKS}/${task.key}`, task);
            return response.data;
        } catch (err) {
            console.error(err);
            return null;
        }
    }

    async deleteTask(taskKey: React.Key): Promise<boolean> {
        try {
            await axios.delete(`${API_URL}${ROUTES.TASKS}/${taskKey}`);
            return true;
        } catch (err) {
            console.error(err);
            return false;
        }
    }
}

export default new TaskService();