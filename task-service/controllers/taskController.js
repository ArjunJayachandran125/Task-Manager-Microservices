import asyncHandler from 'express-async-handler';
import Task from '../models/taskModel.js';
import { createTaskCheck, updateTaskCheck } from '../utils/validate.js';
import { sendToQueue } from '../utils/rabbit.js';

// @desc Create a task
// @route POST /api/tasks
// @access Private
export const createTask = asyncHandler(async(req,res) => {
    const { error, value } = createTaskCheck.validate(req.body);
    if(error){
        res.status(400);
        throw new Error(error.details[0].message);
    }
    const { title, description, status } = value;
    const task = await Task.create({
        title,
        description,
        status,
        user: req.user.id,
    });
    res.status(201).json({
        message: "Task created successfully",
        task,
    });
    sendToQueue({
        type: "TASK-CREATED",
        taskId: task._id,
        title: task.title,
        userId: req.user.id,
    });
});

// @desc Get all tasks
// @route GET /api/tasks/
// @access Private
export const getTasks = asyncHandler(async(req, res) => {
    const tasks = await Task.find({ user: req.user.id });
    if(tasks.length === 0){
        res.status(404);
        throw new Error("This user has not created any tasks yet");
    }
    res.status(200).json({
        message: "Tasks fetched successfully",
        tasks,
    });
});

// @desc Get task with id
// @route GET /api/tasks/:id
// @access Private
export const getTask = asyncHandler(async(req, res) => {
    const task = await Task.findById(req.params.id);
    if(!task){
        res.status(404);
        throw new Error("Task with this id does not exist");
    }
    if(req.user.id !== task.user.toString()){
        res.status(403);
        throw new Error("Forbidden access");
    }
    res.status(200).json({
        message: "Task fetched successfully",
        task,
    });
});

// @desc Update task with id
// @route PUT /api/tasks/:id
// @access Private
export const updateTask = asyncHandler(async(req, res) => {
    const { error, value } = updateTaskCheck.validate(req.body);
    if(error){
        res.status(400);
        throw new Error(error.details[0].message);
    }
    const { title, description, status } = value;
    const updatedTask = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, {
        title,
        description,
        status,
    }, { new: true, runValidators: true });
    if(!updatedTask){
        res.status(404);
        throw new Error("Task with this id does not exist or user unauthorized");
    }
    res.status(200).json({
        message: "Task updated successfully",
        updatedTask,
    });
    sendToQueue({
        type: "TASK-UPDATED",
        taskId: updatedTask._id,
        title: updatedTask.title,
        userId: req.user.id,
    });
});

// @desc Delete task with id
// @route DELETE /api/tasks/:id
// @access Private
export const deleteTask = asyncHandler(async(req, res) => {
    const deletedTask = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if(!deletedTask){
        res.status(404);
        throw new Error("Task with this id does not exist or user unauthorized");
    }
    res.status(200).json({
        message: "Task deleted successfully",
        deletedTask,
    });
    sendToQueue({
        type: "TASK-DELETED",
        taskId: deletedTask._id,
        title: deletedTask.title,
        userId: req.user.id,
    });
});