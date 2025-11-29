import { RequestHandler } from "express";

// Type for project status
export type ProjectStatus =
  | "draft"
  | "submitted"
  | "under-review"
  | "approved"
  | "revision-needed";

interface StatusUpdateRequest {
  status: ProjectStatus;
  feedback?: string;
  rating?: number;
}

// Update project status by project ID
export const updateProjectStatus: RequestHandler = (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, feedback, rating } = req.body as StatusUpdateRequest;

    // Validate inputs
    if (!projectId) {
      res.status(400).json({ error: "Project ID is required" });
      return;
    }

    const validStatuses: ProjectStatus[] = [
      "draft",
      "submitted",
      "under-review",
      "approved",
      "revision-needed",
    ];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ error: "Invalid status" });
      return;
    }

    // In a real app, this would update the database
    // For now, we return success with the updated project
    res.json({
      success: true,
      message: `Project ${projectId} status updated to ${status}`,
      projectId,
      status,
      feedback,
      rating,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update project status" });
  }
};

// Get project by ID
export const getProjectById: RequestHandler = (req, res) => {
  try {
    const { projectId } = req.params;

    if (!projectId) {
      res.status(400).json({ error: "Project ID is required" });
      return;
    }

    // In a real app, this would fetch from database
    res.json({
      message: "Project retrieved successfully",
      projectId,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve project" });
  }
};
