import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Zap,
  TrendingUp,
  Users,
  Award,
  Smartphone,
  Workflow,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Layout from "@/components/Layout";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-white to-background py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                FEDF-PS39 · Online Student Project & Portfolio System
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Online Student Project &{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Portfolio Management
              </span>{" "}
              System
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
              This platform helps students upload their projects, build
              portfolios, and track milestones, while teachers and admins review
              submissions, monitor progress, and provide structured feedback.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white"
              >
                <Link to="/register">Get Started as Student</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border"
              >
                <Link to="/register?role=admin">Teacher / Admin Sign Up</Link>
              </Button>
            </div>

            {/* Hero Image Placeholder */}
            <div className="rounded-lg overflow-hidden border border-border shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">PS</span>
                  </div>
                  <p className="text-foreground/60">
                    Student Project & Portfolio Platform (FEDF-PS39)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything you need
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Powerful features designed for students and teachers to collaborate
              effectively
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Student Portfolios
              </h3>
              <p className="text-foreground/70">
                Create and manage your personal portfolio with projects, media,
                and achievements.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Workflow className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Project Tracking
              </h3>
              <p className="text-foreground/70">
                Track progress with milestones, status updates, and completion
                percentages.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Media Upload
              </h3>
              <p className="text-foreground/70">
                Upload images, PDFs, and videos. Support for YouTube links and
                project previews.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Teacher / Admin Dashboard
              </h3>
              <p className="text-foreground/70">
                Teacher admins can review projects, track progress, and analyze
                statistics.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Achievements
              </h3>
              <p className="text-foreground/70">
                Earn badges, build your reputation, and showcase your skills to
                the world.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-lg border border-border bg-white hover:shadow-lg transition">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Analytics
              </h3>
              <p className="text-foreground/70">
                Get insights with detailed analytics and performance metrics for
                students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Get started in minutes with our intuitive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: 1,
                title: "Sign Up",
                description:
                  "Create your account as a student or teacher/admin in seconds.",
              },
              {
                step: 2,
                title: "Create Projects",
                description:
                  "Add your projects with descriptions, media, and milestones.",
              },
              {
                step: 3,
                title: "Share & Showcase",
                description:
                  "Share your portfolio for evaluation and get feedback from teachers.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <span className="text-2xl font-bold text-white">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 max-w-xs">
                    {item.description}
                  </p>
                </div>
                {item.step < 3 && (
                  <div className="hidden md:block absolute top-8 -right-12 w-8 h-8">
                    <ArrowRight className="w-8 h-8 text-primary/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student vs Admin Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for Everyone
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Tailored experiences for students and administrators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Card */}
            <div className="p-8 rounded-lg border border-border bg-gradient-to-br from-primary/5 to-transparent">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                For Students
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Create and manage your portfolio
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Track project progress with milestones
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Upload media and showcase your work
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Receive feedback from teachers
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Earn achievements and build reputation
                  </span>
                </li>
              </ul>
              <Button asChild className="w-full mt-6 bg-primary hover:bg-primary/90">
                <Link to="/register">Join as Student</Link>
              </Button>
            </div>

            {/* Admin Card */}
            <div className="p-8 rounded-lg border border-border bg-gradient-to-br from-secondary/5 to-transparent">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                For Teachers & Admins
              </h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Review student portfolios
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Approve or reject projects
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Track student progress
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    Add feedback on milestones
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">
                    View analytics and statistics
                  </span>
                </li>
              </ul>
              <Button asChild className="w-full mt-6 bg-secondary hover:bg-secondary/90">
                <Link to="/register?role=admin">Join as Admin</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary via-accent to-secondary bg-opacity-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            Use this platform to track, manage, and showcase your academic
            projects and portfolios for FEDF-PS39.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              <Link to="/register">Sign Up as Student</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/portfolios">Browse Portfolios</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
