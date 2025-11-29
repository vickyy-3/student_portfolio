import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, X, AlertCircle, CheckCircle } from "lucide-react";
import { Project } from "@shared/api";

interface FeedbackNotificationProps {
  userId: string;
}

export function FeedbackNotification({ userId }: FeedbackNotificationProps) {
  const [unreadFeedback, setUnreadFeedback] = useState<any[]>([]);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  useEffect(() => {
    checkForNewFeedback();
  }, [userId]);

  const checkForNewFeedback = () => {
    const projects = JSON.parse(localStorage.getItem("projects") || "[]");
    const studentProjects = projects.filter(
      (p: Project) => p.studentId === userId
    );

    const notifications: any[] = [];

    studentProjects.forEach((project: Project) => {
      project.feedback.forEach((fb) => {
        const key = `${project.id}-${fb.id}`;
        if (!dismissed.has(key) && fb.status === "reviewed") {
          notifications.push({
            key,
            projectTitle: project.title,
            status: project.status,
            feedback: fb,
          });
        }
      });
    });

    setUnreadFeedback(notifications);
  };

  const dismissNotification = (key: string) => {
    setDismissed((prev) => new Set([...prev, key]));
    setUnreadFeedback((prev) => prev.filter((n) => n.key !== key));
  };

  if (unreadFeedback.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 mb-6">
      {unreadFeedback.map((notification) => (
        <Card
          key={notification.key}
          className="p-4 border-l-4 border-primary bg-primary/5"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              {notification.status === "approved" ? (
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              ) : notification.status === "revision-needed" ? (
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              ) : (
                <MessageSquare className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground">
                  New feedback on "{notification.projectTitle}"
                </p>
                <p className="text-sm text-foreground/70 mt-1">
                  {notification.feedback.content}
                </p>
                <p className="text-xs text-foreground/50 mt-2">
                  From: {notification.feedback.adminName}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dismissNotification(notification.key)}
              className="ml-2 flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
