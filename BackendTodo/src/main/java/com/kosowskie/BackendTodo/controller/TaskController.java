package com.kosowskie.BackendTodo.controller;

import com.kosowskie.BackendTodo.model.Task;
import com.kosowskie.BackendTodo.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    @Autowired
    private TaskService taskService;

    @GetMapping("api/tasks")
    public List<Task> getTasks(){
        return taskService.getTasks();
    }

    @PostMapping
    public Task addTask(@RequestBody Task task){
        return taskService.addTask(task);
    }
}
