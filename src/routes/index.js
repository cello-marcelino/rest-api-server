import { Router } from "express";

export const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "REST API Server is running",
  });
});
