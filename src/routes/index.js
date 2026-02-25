import { Router } from "express";
import { taskRouter } from "./task.routes.js";

export const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "REST API Server is running" });
});

router.use("/tasks", taskRouter);