import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowLeft,
  FileText,
  Download,
  Send,
  Check,
  AlertCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  Edit3,
} from "lucide-react";
import { toast } from "sonner";
import { Project } from "@shared/api";
import { Textarea } from "@/components/ui/textarea";

export default function ReviewProject() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [feedbackText, setFeedbackText] = useState("");
  const [rating, setRating] = useState(0);
  const [actionInProgress, setActionInProgress] = useState(false);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = () => {
    const projects = JSON.parse(localStorage.getItem("projects") || "[]");
    const found = projects.find((p: Project) => p.id === projectId);

    if (!found) {
      toast.error("Project not found");
      navigate("/admin-dashboard");
      return;
    }

    setProject(found);
    setLoading(false);
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-foreground/70">Loading project...</p>
        </div>
      </Layout>
    );
  }

  if (!project) {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-secondary/10 text-secondary";
      case "under-review":
        return "bg-primary/10 text-primary";
      case "revision-needed":
        return "bg-yellow-100 text-yellow-700";
      case "submitted":
        return "bg-accent/10 text-accent";
      default:
        return "bg-muted/50 text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <Check className="w-4 h-4" />;
      case "under-review":
        return <AlertCircle className="w-4 h-4" />;
      case "revision-needed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const updateProjectStatus = async (newStatus: string) => {
    if (newStatus === "approved" && !feedbackText.trim()) {
      // Allow approval without feedback
    } else if (!feedbackText.trim()) {
      toast.error("Please provide feedback");
      return;
    }

    setActionInProgress(true);

    try {
      // Call API endpoint: PATCH /api/projects/:projectId/status
      const response = await fetch(`/api/projects/${projectId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
          feedback: feedbackText,
          rating: rating > 0 ? rating : undefined,
          adminId: user?.id,
          adminName: user?.name,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update project status");
      }

      // Update local storage to reflect changes immediately
      const projects = JSON.parse(localStorage.getItem("projects") || "[]");
      const updatedProjects = projects.map((p: Project) => {
        if (p.id === projectId) {
          return {
            ...p,
            status: newStatus,
            feedback: [
              ...p.feedback,
              {
                id: Math.random().toString(36).substr(2, 9),
                adminId: user?.id || "",
                adminName: user?.name || "Admin",
                content: feedbackText,
                rating: rating > 0 ? rating : undefined,
                createdAt: new Date().toISOString(),
                status: "reviewed" as const,
              },
            ],
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      });

      localStorage.setItem("projects", JSON.stringify(updatedProjects));

      // Show success message based on action
      const statusMessages: Record<string, string> = {
        approved: "Project approved successfully!",
        "revision-needed": "Revision request sent to student!",
        "under-review": "Project status updated to Under Review!",
      };

      toast.success(statusMessages[newStatus] || "Status updated successfully!");

      // Redirect back to admin dashboard
      setTimeout(() => {
        navigate("/admin-dashboard");
      }, 1500);
    } catch (error) {
      toast.error("Failed to update project status");
      console.error(error);
    } finally {
      setActionInProgress(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="outline"
              size="icon"
              className="border-border"
              onClick={() => navigate("/admin-dashboard")}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground">
                Review Submission
              </h1>
              <p className="text-foreground/70 mt-1">
                Review and provide feedback on student project
              </p>
            </div>
          </div>

          {/* Project Overview */}
          <Card className="p-6 mb-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {project.title}
              </h2>
              <p className="text-foreground/70 mb-4">
                by <strong>{project.studentName}</strong>
              </p>
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                  project.status
                )}`}
              >
                {getStatusIcon(project.status)}
                {project.status.replace(/-/g, " ").toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
              <div>
                <p className="text-sm text-foreground/70">Category</p>
                <p className="font-semibold text-foreground">
                  {project.category}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Submitted</p>
                <p className="font-semibold text-foreground">
                  {formatDate(project.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Completion</p>
                <p className="font-semibold text-foreground">
                  {project.completionPercentage}%
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Feedbacks</p>
                <p className="font-semibold text-foreground">
                  {project.feedback.length}
                </p>
              </div>
            </div>
          </Card>

          {/* Description */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Project Description
            </h3>
            <p className="text-foreground/70">{project.description}</p>
          </Card>

          {/* Files */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Submitted Files ({project.files.length})
            </h3>

            {project.files.length === 0 ? (
              <p className="text-foreground/70">No files in this submission</p>
            ) : (
              <div className="space-y-2">
                {project.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-background rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-foreground/70">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border ml-2 flex-shrink-0"
                      asChild
                    >
                      <a
                        href={file.url}
                        download={file.name}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Previous Feedback */}
          {project.feedback.length > 0 && (
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Previous Feedback ({project.feedback.length})
              </h3>
              <div className="space-y-4">
                {project.feedback.map((fb) => (
                  <div
                    key={fb.id}
                    className="p-4 bg-background rounded-lg border border-border"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold text-foreground">
                          {fb.adminName}
                        </p>
                        <p className="text-xs text-foreground/70">
                          {formatDate(fb.createdAt)}
                        </p>
                      </div>
                      {fb.rating && (
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < fb.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-foreground/30"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-foreground/70 text-sm">{fb.content}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Feedback Form - Per Project */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Add Feedback for This Project
            </h3>

            <div className="space-y-4">
              {/* Rating */}
              <div className="space-y-2">
                <Label className="text-foreground">Rating (Optional)</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition"
                      disabled={actionInProgress}
                    >
                      <Star
                        className={`w-6 h-6 cursor-pointer transition ${
                          star <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-foreground/30 hover:text-foreground/50"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <div className="space-y-2">
                <Label htmlFor="feedback" className="text-foreground">
                  Feedback
                </Label>
                <Textarea
                  id="feedback"
                  placeholder="Enter your feedback for this student's project..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  rows={5}
                  className="bg-background border-border"
                  disabled={actionInProgress}
                />
              </div>

              {/* Action Buttons - Per Project */}
              <div className="space-y-3 pt-4 border-t border-border">
                <p className="text-sm font-semibold text-foreground">
                  Select an action for this project:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {/* Approve Button */}
                  <Button
                    className="bg-secondary hover:bg-secondary/90"
                    onClick={() => updateProjectStatus("approved")}
                    disabled={actionInProgress}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    {actionInProgress ? "Processing..." : "Approve"}
                  </Button>

                  {/* Request Changes Button */}
                  <Button
                    className="bg-yellow-600 hover:bg-yellow-700"
                    onClick={() => updateProjectStatus("revision-needed")}
                    disabled={actionInProgress || !feedbackText.trim()}
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    {actionInProgress ? "Processing..." : "Changes"}
                  </Button>

                  {/* Reject Button */}
                  <Button
                    className="bg-destructive hover:bg-destructive/90"
                    onClick={() => updateProjectStatus("under-review")}
                    disabled={actionInProgress}
                  >
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {actionInProgress ? "Processing..." : "Review"}
                  </Button>
                </div>

                <p className="text-xs text-foreground/70 pt-2">
                  💡 Tip: Adding feedback helps students improve. Request
                  Changes requires feedback to ensure clarity.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
