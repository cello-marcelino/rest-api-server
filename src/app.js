import express from "express";
import { router } from "./routes/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";

export const app = express();

// built-in middleware
app.use(express.json());

// routes
app.use("/api", router);
app.use(errorHandler);
