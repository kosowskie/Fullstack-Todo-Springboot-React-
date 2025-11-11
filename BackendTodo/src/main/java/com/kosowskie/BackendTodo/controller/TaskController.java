package com.kosowskie.BackendTodo.controller;

import com.kosowskie.BackendTodo.model.Task;
import com.kosowskie.BackendTodo.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TaskController {
    @Autowired
    private TaskService taskService;

    @GetMapping("api/tasks")
    public List<Task> getTasks(){
        return taskService.getTasks();
    }
}
