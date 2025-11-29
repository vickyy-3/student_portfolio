import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import {
  Upload,
  X,
  FileText,
  Plus,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Project, ProjectFile } from "@shared/api";
import { Textarea } from "@/components/ui/textarea";

export default function CreateProject() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    dueDate: "",
    tags: "",
  });

  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const categories = [
    "Web Application",
    "Mobile App",
    "Game Development",
    "Data Science",
    "Machine Learning",
    "UI/UX Design",
    "Backend Development",
    "DevOps",
    "Cybersecurity",
    "AI/ML Project",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles) {
      processFiles(droppedFiles);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const processFiles = (fileList: FileList) => {
    const maxSize = 50 * 1024 * 1024; // 50MB
    const newFiles: ProjectFile[] = [];

    Array.from(fileList).forEach((file) => {
      if (file.size > maxSize) {
        toast.error(`File ${file.name} is too large (max 50MB)`);
        return;
      }

      const fileObj: ProjectFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
        uploadedAt: new Date().toISOString(),
      };

      newFiles.push(fileObj);
    });

    setFiles((prev) => [...prev, ...newFiles]);

    if (newFiles.length > 0) {
      toast.success(`${newFiles.length} file(s) added`);
    }
  };

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Project title is required");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Project description is required");
      return;
    }

    if (files.length === 0) {
      toast.error("Please upload at least one file");
      return;
    }

    setLoading(true);

    try {
      const newProject: Project = {
        id: Math.random().toString(36).substr(2, 9),
        studentId: user?.id || "",
        studentName: user?.name || "",
        title: formData.title,
        description: formData.description,
        category: formData.category,
        status: "submitted",
        completionPercentage: 75,
        dueDate: formData.dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        files: files,
        feedback: [],
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      };

      const existingProjects = JSON.parse(
        localStorage.getItem("projects") || "[]"
      );
      localStorage.setItem(
        "projects",
        JSON.stringify([...existingProjects, newProject])
      );

      toast.success("Project created successfully!");
      navigate("/student-dashboard");
    } catch (error) {
      toast.error("Failed to create project");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Create New Project
            </h1>
            <p className="text-foreground/70">
              Upload your project files and share your work with instructors
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Project Details Section */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Project Details
              </h2>

              <div className="space-y-4">
                {/* Title */}
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-foreground">
                    Project Title *
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Enter your project title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="bg-background border-border"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-foreground">
                    Project Description *
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your project, what you built, and the technologies used..."
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={5}
                    className="bg-background border-border"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-foreground">
                      Category *
                    </Label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Due Date */}
                  <div className="space-y-2">
                    <Label htmlFor="dueDate" className="text-foreground">
                      Due Date
                    </Label>
                    <Input
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <Label htmlFor="tags" className="text-foreground">
                    Tags (comma-separated)
                  </Label>
                  <Input
                    id="tags"
                    name="tags"
                    placeholder="e.g., React, Node.js, TypeScript, API"
                    value={formData.tags}
                    onChange={handleInputChange}
                    className="bg-background border-border"
                  />
                  {formData.tags && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.tags
                        .split(",")
                        .filter((tag) => tag.trim())
                        .map((tag) => (
                          <span
                            key={tag}
                            className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                          >
                            {tag.trim()}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* File Upload Section */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Files *
              </h2>

              {/* Drag and Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-12 text-center transition ${
                  dragActive
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Upload className="w-12 h-12 text-foreground/40 mx-auto mb-4" />
                <p className="text-foreground font-medium mb-1">
                  Drag and drop your files here
                </p>
                <p className="text-foreground/70 text-sm mb-4">
                  or click to browse (Max 50MB per file)
                </p>
                <label>
                  <Input
                    type="file"
                    multiple
                    onChange={handleFileInputChange}
                    className="hidden"
                    accept="*"
                  />
                  <Button
                    type="button"
                    className="bg-primary hover:bg-primary/90"
                    asChild
                  >
                    <span>Browse Files</span>
                  </Button>
                </label>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    Uploaded Files ({files.length})
                  </h3>
                  <div className="space-y-2">
                    {files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-foreground/70">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          className="ml-2 p-1 hover:bg-destructive/10 rounded transition"
                        >
                          <X className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Submit Section */}
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary/90"
              >
                {loading ? "Creating..." : "Create Project"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="border-border"
                onClick={() => navigate("/student-dashboard")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
