import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FeedbackNotification } from "@/components/FeedbackNotification";
import {
  Plus,
  FileText,
  Zap,
  Award,
  Settings,
  LogOut,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
} from "lucide-react";
import { Project } from "@shared/api";

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    submitted: 0,
    approved: 0,
    underReview: 0,
  });

  useEffect(() => {
    loadProjects();
    // Reload projects every 2 seconds to reflect admin changes
    const interval = setInterval(loadProjects, 2000);
    return () => clearInterval(interval);
  }, [user]);

  const loadProjects = () => {
    const allProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    const studentProjects = allProjects.filter(
      (p: Project) => p.studentId === user?.id
    );

    setProjects(studentProjects);

    const approved = studentProjects.filter(
      (p: Project) => p.status === "approved"
    ).length;
    const underReview = studentProjects.filter(
      (p: Project) => p.status === "under-review"
    ).length;
    const submitted = studentProjects.filter(
      (p: Project) => p.status === "submitted"
    ).length;

    setStats({
      total: studentProjects.length,
      submitted,
      approved,
      underReview,
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const student = {
    name: user?.name || "Student",
    email: user?.email || "",
    department: user?.department || "Computer Science",
  };

  const achievements = [
    {
      id: 1,
      name: "Project Creator",
      icon: "🚀",
      unlocked: projects.length > 0,
    },
    {
      id: 2,
      name: "Project Approved",
      icon: "⭐",
      unlocked: stats.approved > 0,
    },
    {
      id: 3,
      name: "Prolific Builder",
      icon: "🏆",
      unlocked: projects.length >= 3,
    },
  ];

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
      case "draft":
        return "bg-muted/50 text-foreground";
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
      case "submitted":
        return <Zap className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-white border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Welcome, {student.name.split(" ")[0]}!
                </h1>
                <p className="text-foreground/70 mt-2">
                  Here's your project dashboard
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-border">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button
                  variant="outline"
                  className="border-border"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Feedback Notifications */}
          <FeedbackNotification userId={user?.id || ""} />

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Total Projects</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.total}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Approved</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.approved}
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Under Review</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.underReview}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Achievements</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {achievements.filter((a) => a.unlocked).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Projects Section */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Your Projects
                </h2>
                <Button
                  className="bg-primary hover:bg-primary/90"
                  onClick={() => navigate("/create-project")}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </div>

              {projects.length === 0 ? (
                <Card className="p-12 text-center border-2 border-dashed border-border">
                  <FileText className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No projects yet
                  </h3>
                  <p className="text-foreground/70 mb-6">
                    Get started by creating your first project
                  </p>
                  <Button
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => navigate("/create-project")}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Project
                  </Button>
                </Card>
              ) : (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <Card
                      key={project.id}
                      className="p-6 hover:shadow-lg transition cursor-pointer"
                      onClick={() => navigate(`/project/${project.id}`)}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">
                              {project.title}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                project.status
                              )}`}
                            >
                              {getStatusIcon(project.status)}
                              {project.status.replace(/-/g, " ").toUpperCase()}
                            </span>
                          </div>
                          <p className="text-foreground/70 text-sm mb-3 line-clamp-2">
                            {project.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm flex-wrap">
                            <span className="inline-block px-3 py-1 bg-background rounded text-foreground/70">
                              {project.category}
                            </span>
                            {project.dueDate && (
                              <span className="flex items-center gap-1 text-foreground/70">
                                <Calendar className="w-4 h-4" />
                                {formatDate(project.dueDate)}
                              </span>
                            )}
                            <span className="flex items-center gap-1 text-foreground/70">
                              <FileText className="w-4 h-4" />
                              {project.files.length} file
                              {project.files.length !== 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-foreground/70">
                            Progress
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            {project.completionPercentage}%
                          </span>
                        </div>
                        <div className="w-full bg-background rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                            style={{ width: `${project.completionPercentage}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Feedback Count */}
                      {project.feedback.length > 0 && (
                        <div className="mb-4 p-3 bg-primary/5 rounded border border-primary/20">
                          <p className="text-sm text-foreground/70">
                            <strong>{project.feedback.length}</strong> feedback
                            {project.feedback.length !== 1 ? "s" : ""} from
                            instructor
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/project/${project.id}`);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Achievements */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Achievements
                </h3>
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`flex items-center gap-3 p-3 rounded-lg transition ${
                        achievement.unlocked
                          ? "bg-background"
                          : "bg-muted/30 opacity-50"
                      }`}
                    >
                      <span className="text-2xl">{achievement.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm text-foreground font-medium">
                          {achievement.name}
                        </p>
                        {!achievement.unlocked && (
                          <p className="text-xs text-foreground/50">
                            Locked
                          </p>
                        )}
                      </div>
                      {achievement.unlocked && (
                        <CheckCircle className="w-4 h-4 text-secondary" />
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-background rounded">
                    <span className="text-sm text-foreground/70">
                      Average Completion
                    </span>
                    <span className="font-semibold text-foreground">
                      {projects.length > 0
                        ? Math.round(
                            projects.reduce(
                              (sum, p) => sum + p.completionPercentage,
                              0
                            ) / projects.length
                          )
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded">
                    <span className="text-sm text-foreground/70">
                      Total Files
                    </span>
                    <span className="font-semibold text-foreground">
                      {projects.reduce((sum, p) => sum + p.files.length, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded">
                    <span className="text-sm text-foreground/70">
                      Total Feedback
                    </span>
                    <span className="font-semibold text-foreground">
                      {projects.reduce((sum, p) => sum + p.feedback.length, 0)}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
