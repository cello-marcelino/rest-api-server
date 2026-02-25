import { taskService } from "../services/task.service.js";
import { AppError } from "../utils/appError.js";
import { successResponse } from "../utils/response.js";

export const taskController = {
  getAll(req, res, next) {
    try {
      const tasks = taskService.getAll();
      return successResponse(res, tasks);
    } catch (error) {
      next(error);
    }
  },

  getById(req, res, next) {
    try {
      const id = Number(req.params.id);
      const task = taskService.getById(id);

      if (!task) {
        throw new AppError("Task not found", 404);
      }

      return successResponse(res, task);
    } catch (error) {
      next(error);
    }
  },

  create(req, res, next) {
    try {
      const { title } = req.body;

      if (!title) {
        throw new AppError("Title is required", 400);
      }

      const newTask = taskService.create(title);
      return successResponse(res, newTask, 201);
    } catch (error) {
      next(error);
    }
  },

  delete(req, res, next) {
    try {
      const id = Number(req.params.id);
      const deleted = taskService.delete(id);

      if (!deleted) {
        throw new AppError("Task not found", 404);
      }

      return successResponse(res, deleted);
    } catch (error) {
      next(error);
    }
  },

  update(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { title } = req.body;

      const updated = taskService.update(id, title);

      if (!updated) {
        throw new AppError("Task not found", HTTP_STATUS.NOT_FOUND);
      }

      return successResponse(res, updated);
    } catch (error) {
      next(error);
    }
  },
};
