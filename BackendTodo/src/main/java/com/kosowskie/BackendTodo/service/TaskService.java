package com.kosowskie.BackendTodo.service;

import com.kosowskie.BackendTodo.model.Task;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class TaskService {
    private static List<Task> tasks = new ArrayList<>();

    static {
        tasks.add(new Task(1L, "Lorem Ipsum", "Lorem Ipsum"));
        tasks.add(new Task(2L, "Example task 1", "Example description of task 1"));
        tasks.add(new Task(3L, "Example task 2", "Example description of task 2"));
    }

    public List<Task> getTasks() {
        return tasks;
    }
}
