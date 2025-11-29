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
  Trash2,
  Edit,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Project } from "@shared/api";
import { Textarea } from "@/components/ui/textarea";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    completionPercentage: 0,
  });

  useEffect(() => {
    loadProjectData();
    // Reload project data every 2 seconds to reflect admin feedback
    const interval = setInterval(loadProjectData, 2000);
    return () => clearInterval(interval);
  }, [projectId, user, navigate]);

  const loadProjectData = () => {
    const projects = JSON.parse(localStorage.getItem("projects") || "[]");
    const found = projects.find((p: Project) => p.id === projectId);

    if (!found) {
      toast.error("Project not found");
      navigate("/student-dashboard");
      return;
    }

    if (found.studentId !== user?.id) {
      toast.error("You don't have permission to view this project");
      navigate("/student-dashboard");
      return;
    }

    setProject(found);
    setEditData({
      title: found.title,
      description: found.description,
      completionPercentage: found.completionPercentage,
    });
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
      case "draft":
        return "bg-muted/50 text-foreground";
      case "submitted":
        return "bg-accent/10 text-accent";
      default:
        return "bg-muted/50 text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "under-review":
        return <Clock className="w-4 h-4" />;
      case "revision-needed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]:
        name === "completionPercentage" ? parseInt(value) || 0 : value,
    }));
  };

  const handleSaveEdit = () => {
    if (!editData.title.trim()) {
      toast.error("Title cannot be empty");
      return;
    }

    const projects = JSON.parse(localStorage.getItem("projects") || "[]");
    const updated = projects.map((p: Project) => {
      if (p.id === projectId) {
        return {
          ...p,
          title: editData.title,
          description: editData.description,
          completionPercentage: editData.completionPercentage,
          updatedAt: new Date().toISOString(),
        };
      }
      return p;
    });

    localStorage.setItem("projects", JSON.stringify(updated));
    setProject({
      ...project,
      title: editData.title,
      description: editData.description,
      completionPercentage: editData.completionPercentage,
    });
    setIsEditing(false);
    toast.success("Project updated successfully");
  };

  const handleDeleteProject = () => {
    if (!confirm("Are you sure you want to delete this project?")) {
      return;
    }

    const projects = JSON.parse(localStorage.getItem("projects") || "[]");
    const filtered = projects.filter((p: Project) => p.id !== projectId);
    localStorage.setItem("projects", JSON.stringify(filtered));
    toast.success("Project deleted");
    navigate("/student-dashboard");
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
              onClick={() => navigate("/student-dashboard")}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground">
                Project Details
              </h1>
              <p className="text-foreground/70 mt-1">
                View and manage your project
              </p>
            </div>
          </div>

          {/* Project Overview */}
          <Card className="p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                {isEditing ? (
                  <Input
                    type="text"
                    name="title"
                    value={editData.title}
                    onChange={handleEditChange}
                    className="text-2xl font-bold mb-2 bg-background border-border"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {project.title}
                  </h2>
                )}
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    project.status
                  )}`}
                >
                  {getStatusIcon(project.status)}
                  {project.status.replace(/-/g, " ").toUpperCase()}
                </span>
              </div>
              <div className="flex gap-2">
                {!isEditing && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border"
                      onClick={() => setIsEditing(true)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border text-destructive hover:bg-destructive/10"
                      onClick={handleDeleteProject}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
              <div>
                <p className="text-sm text-foreground/70">Category</p>
                <p className="font-semibold text-foreground">
                  {project.category}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Status</p>
                <p className="font-semibold text-foreground capitalize">
                  {project.status.replace(/-/g, " ")}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Created</p>
                <p className="font-semibold text-foreground">
                  {formatDate(project.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-sm text-foreground/70">Due Date</p>
                <p className="font-semibold text-foreground">
                  {project.dueDate || "No due date"}
                </p>
              </div>
            </div>
          </Card>

          {/* Description */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Description
            </h3>
            {isEditing ? (
              <Textarea
                name="description"
                value={editData.description}
                onChange={handleEditChange}
                rows={5}
                className="bg-background border-border"
              />
            ) : (
              <p className="text-foreground/70">{project.description}</p>
            )}
          </Card>

          {/* Completion */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Completion Progress
            </h3>
            {isEditing ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="completion" className="text-foreground">
                    Completion Percentage
                  </Label>
                  <span className="font-semibold text-foreground">
                    {editData.completionPercentage}%
                  </span>
                </div>
                <Input
                  id="completion"
                  type="range"
                  name="completionPercentage"
                  min="0"
                  max="100"
                  value={editData.completionPercentage}
                  onChange={handleEditChange}
                  className="bg-background border-border"
                />
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-foreground/70">Progress</span>
                  <span className="font-semibold text-foreground">
                    {project.completionPercentage}%
                  </span>
                </div>
                <div className="w-full bg-background rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all"
                    style={{ width: `${project.completionPercentage}%` }}
                  ></div>
                </div>
              </>
            )}
          </Card>

          {/* Edit Actions */}
          {isEditing && (
            <Card className="p-6 mb-6 bg-primary/5 border-primary/20">
              <div className="flex gap-3">
                <Button
                  className="bg-primary hover:bg-primary/90"
                  onClick={handleSaveEdit}
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  className="border-border"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </Card>
          )}

          {/* Files */}
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Files ({project.files.length})
            </h3>

            {project.files.length === 0 ? (
              <p className="text-foreground/70">
                No files uploaded yet for this project
              </p>
            ) : (
              <div className="space-y-2">
                {project.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-foreground/70">
                          {formatFileSize(file.size)} • Uploaded{" "}
                          {formatDate(file.uploadedAt)}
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

          {/* Tags */}
          {project.tags.length > 0 && (
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          )}

          {/* Feedback Section */}
          {project.feedback.length > 0 && (
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Instructor Feedback ({project.feedback.length})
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
                        <div className="text-sm font-semibold text-primary">
                          Rating: {fb.rating}/5
                        </div>
                      )}
                    </div>
                    <p className="text-foreground/70 text-sm">{fb.content}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
