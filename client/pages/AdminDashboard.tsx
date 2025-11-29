import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Users,
  FileText,
  CheckCircle,
  AlertCircle,
  Settings,
  LogOut,
  TrendingUp,
  Clock,
  Eye,
  MessageSquare,
  Download,
} from "lucide-react";
import { Project } from "@shared/api";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalProjects: 0,
    pendingReview: 0,
    approved: 0,
    revisionNeeded: 0,
  });

  useEffect(() => {
    loadProjectData();
    // Reload project data every 2 seconds to reflect changes
    const interval = setInterval(loadProjectData, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadProjectData = () => {
    const allProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    setProjects(allProjects);

    const uniqueStudents = new Set(allProjects.map((p: Project) => p.studentId))
      .size;
    const pending = allProjects.filter(
      (p: Project) => p.status === "under-review" || p.status === "submitted"
    ).length;
    const approved = allProjects.filter(
      (p: Project) => p.status === "approved"
    ).length;
    const revisionNeeded = allProjects.filter(
      (p: Project) => p.status === "revision-needed"
    ).length;

    setStats({
      totalStudents: uniqueStudents,
      totalProjects: allProjects.length,
      pendingReview: pending,
      approved,
      revisionNeeded,
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-secondary/10 text-secondary";
      case "under-review":
      case "submitted":
        return "bg-primary/10 text-primary";
      case "revision-needed":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-muted/50 text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "under-review":
      case "submitted":
        return <Clock className="w-4 h-4" />;
      case "revision-needed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  // Get projects sorted by submission date (newest first)
  const sortedProjects = [...projects].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Get top students by project count
  const studentProjectStats: Record<string, any> = {};
  projects.forEach((project: Project) => {
    if (!studentProjectStats[project.studentId]) {
      studentProjectStats[project.studentId] = {
        name: project.studentName,
        email: project.studentName, // In a real app, would need student email
        projects: 0,
        approved: 0,
        completionRate: 0,
      };
    }
    studentProjectStats[project.studentId].projects += 1;
    if (project.status === "approved") {
      studentProjectStats[project.studentId].approved += 1;
    }
  });

  const topStudents = Object.values(studentProjectStats)
    .map((student: any) => ({
      ...student,
      completionRate:
        student.projects > 0
          ? Math.round((student.approved / student.projects) * 100) + "%"
          : "0%",
    }))
    .sort((a: any, b: any) => b.projects - a.projects)
    .slice(0, 3);

  const recentProjects = sortedProjects.slice(0, 5);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-white border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-foreground/70 mt-2">
                  Manage students, review projects, and track progress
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
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Total Students</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.totalStudents}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Total Projects</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.totalProjects}
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm">Pending Review</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.pendingReview}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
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
                  <p className="text-foreground/70 text-sm">Revision Needed</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.revisionNeeded}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Submissions Section */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Recent Submissions
                </h2>
                <Button variant="outline" className="border-border">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>

              {projects.length === 0 ? (
                <Card className="p-12 text-center border-2 border-dashed border-border">
                  <FileText className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No submissions yet
                  </h3>
                  <p className="text-foreground/70">
                    Projects will appear here as students submit them
                  </p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {recentProjects.map((submission) => (
                    <Card
                      key={submission.id}
                      className="p-6 hover:shadow-lg transition cursor-pointer"
                      onClick={() => navigate(`/review/${submission.id}`)}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">
                              {submission.title}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                submission.status
                              )}`}
                            >
                              {getStatusIcon(submission.status)}
                              {submission.status.replace(/-/g, " ").toUpperCase()}
                            </span>
                          </div>
                          <p className="text-foreground/70 text-sm mb-3">
                            By <strong>{submission.studentName}</strong> •{" "}
                            {submission.category}
                          </p>
                          <div className="mb-3">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm text-foreground/70">
                                Completion
                              </span>
                              <span className="text-sm font-semibold text-foreground">
                                {submission.completionPercentage}%
                              </span>
                            </div>
                            <div className="w-full bg-background rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                                style={{
                                  width: `${submission.completionPercentage}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-foreground/70">
                            <span>Submitted: {formatDate(submission.createdAt)}</span>
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {submission.files.length} file
                              {submission.files.length !== 1 ? "s" : ""}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              {submission.feedback.length} feedback
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-primary hover:bg-primary/90"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/review/${submission.id}`);
                          }}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top Students */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Top Students
                </h3>
                {topStudents.length === 0 ? (
                  <p className="text-sm text-foreground/70">
                    No student data yet
                  </p>
                ) : (
                  <div className="space-y-4">
                    {topStudents.map((student: any, index: number) => (
                      <div
                        key={index}
                        className="border-b border-border last:border-0 pb-4 last:pb-0"
                      >
                        <p className="font-semibold text-foreground">
                          {student.name}
                        </p>
                        <p className="text-xs text-foreground/70 mb-2">
                          {student.email}
                        </p>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="bg-background p-2 rounded text-center">
                            <p className="font-semibold text-foreground">
                              {student.projects}
                            </p>
                            <p className="text-foreground/70">Projects</p>
                          </div>
                          <div className="bg-background p-2 rounded text-center">
                            <p className="font-semibold text-foreground">
                              {student.completionRate}
                            </p>
                            <p className="text-foreground/70">Approved</p>
                          </div>
                          <div className="bg-background p-2 rounded text-center">
                            <p className="font-semibold text-foreground">
                              {student.approved}
                            </p>
                            <p className="text-foreground/70">Count</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* Statistics */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  System Status
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-background rounded">
                    <span className="text-sm text-foreground/70">
                      Approval Rate
                    </span>
                    <span className="font-semibold text-foreground">
                      {stats.totalProjects > 0
                        ? Math.round(
                            (stats.approved / stats.totalProjects) * 100
                          )
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-background rounded">
                    <span className="text-sm text-foreground/70">
                      Avg. Completion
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
