/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// Project Management Types

/**
 * PROJECT STATUS VALUES:
 * - draft: Project created but not submitted
 * - submitted: Student submitted the project
 * - under-review: Admin is reviewing the project
 * - approved: Admin approved the project
 * - revision-needed: Admin requested changes/revisions
 *
 * IMPORTANT: Each project has its own independent status field.
 * Status updates must use PATCH /api/projects/:projectId/status
 * Never update multiple projects at once - always per-project.
 */
export interface ProjectFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface ProjectFeedback {
  id: string;
  adminId: string;
  adminName: string;
  content: string;
  rating?: number;
  createdAt: string;
  status: 'pending' | 'reviewed';
}

export interface Project {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  description: string;
  category: string;
  /**
   * IMPORTANT: This is per-project status, not global.
   * Each project maintains its own status independently.
   * Status updated via PATCH /api/projects/:projectId/status
   */
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'revision-needed';
  completionPercentage: number;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  files: ProjectFile[];
  feedback: ProjectFeedback[];
  tags: string[];
}

export interface StudentStats {
  totalProjects: number;
  completedProjects: number;
  approvedProjects: number;
  averageCompletionRate: number;
}

export interface AdminStats {
  totalStudents: number;
  totalProjects: number;
  pendingReview: number;
  approved: number;
  revisionNeeded: number;
}
