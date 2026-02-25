import { Router } from "express";
import { taskController } from "../controllers/task.controller.js";
import { validateTaskBody } from "../middlewares/validate.middleware.js";

export const taskRouter = Router();

taskRouter.get("/", taskController.getAll);
taskRouter.get("/:id", taskController.getById);
taskRouter.post("/", taskController.create);
taskRouter.delete("/:id", taskController.delete);
taskRouter.put("/:id", validateTaskBody, taskController.update);
taskRouter.post("/", validateTaskBody, taskController.create);
