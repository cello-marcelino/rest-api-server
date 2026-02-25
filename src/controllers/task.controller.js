import { taskService } from "../services/task.service.js";

export const taskController = {
  getAll(req, res, next) {
    try {
      const tasks = taskService.getAll();
      res.json(tasks);
    } catch (error) {
      next(error);
    }
  },

  getById(req, res, next) {
    try {
      const id = Number(req.params.id);
      const task = taskService.getById(id);

      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.json(task);
    } catch (error) {
      next(error);
    }
  },

  create(req, res, next) {
    try {
      const { title } = req.body;

      if (!title) {
        return res.status(400).json({ message: "Title is required" });
      }

      const newTask = taskService.create(title);
      res.status(201).json(newTask);
    } catch (error) {
      next(error);
    }
  },

  delete(req, res, next) {
    try {
      const id = Number(req.params.id);
      const deleted = taskService.delete(id);

      if (!deleted) {
        return res.status(404).json({ message: "Task not found" });
      }

      res.json(deleted);
    } catch (error) {
      next(error);
    }
  },
};
