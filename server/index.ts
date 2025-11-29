import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { updateProjectStatus, getProjectById } from "./routes/projects";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Project routes - Per-project status updates
  app.get("/api/projects/:projectId", getProjectById);
  app.patch("/api/projects/:projectId/status", updateProjectStatus);

  return app;
}
