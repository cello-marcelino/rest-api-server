import express from "express";
import { router } from "./routes/index.js";

export const app = express();

// built-in middleware
app.use(express.json());

// routes
app.use("/api", router);
