import { taskService } from "../services/task.service.js";
import { AppError } from "../utils/appError.js";
import { successResponse } from "../utils/response.js";
import { HTTP_STATUS } from "../constants/httpStatus.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const taskController = {
  getAll: asyncHandler(async (req, res) => {
    const tasks = taskService.getAll();
    return successResponse(res, tasks);
  }),

  getById: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const task = taskService.getById(id);

    if (!task) {
      throw new AppError("Task not found", HTTP_STATUS.NOT_FOUND);
    }

    return successResponse(res, task);
  }),

  create: asyncHandler(async (req, res) => {
    const { title } = req.body;

    const newTask = taskService.create(title);
    return successResponse(res, newTask, HTTP_STATUS.CREATED);
  }),

  update: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const { title } = req.body;

    const updated = taskService.update(id, title);

    if (!updated) {
      throw new AppError("Task not found", HTTP_STATUS.NOT_FOUND);
    }

    return successResponse(res, updated);
  }),

  delete: asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const deleted = taskService.delete(id);

    if (!deleted) {
      throw new AppError("Task not found", HTTP_STATUS.NOT_FOUND);
    }

    return successResponse(res, deleted);
  }),
};