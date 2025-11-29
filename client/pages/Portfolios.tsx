import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Layout from "@/components/Layout";
import {
  Search,
  Filter,
  Zap,
  ExternalLink,
  User,
  Code,
  Award,
  Download,
  Share2,
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Portfolios() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDept, setSelectedDept] = useState("all");

  const portfolios = [
    {
      id: 1,
      name: "Sarah Johnson",
      department: "Computer Science",
      bio: "Full-stack developer passionate about AI and web technologies",
      projects: 5,
      completedProjects: 5,
      achievements: 8,
      categories: ["Web Application", "AI", "Machine Learning"],
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      featured: true,
    },
    {
      id: 2,
      name: "Alex Chen",
      department: "Information Technology",
      bio: "Mobile and game developer with 3 years of experience",
      projects: 4,
      completedProjects: 4,
      achievements: 6,
      categories: ["Mobile App", "Game Development"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      featured: true,
    },
    {
      id: 3,
      name: "Maria Garcia",
      department: "Software Engineering",
      bio: "Creative developer focused on UI/UX and web design",
      projects: 3,
      completedProjects: 3,
      achievements: 5,
      categories: ["Web Application", "UI/UX Design"],
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      featured: false,
    },
    {
      id: 4,
      name: "James Wilson",
      department: "Computer Science",
      bio: "Data scientist and backend engineer specializing in cloud platforms",
      projects: 6,
      completedProjects: 5,
      achievements: 7,
      categories: ["Data Science", "Cloud", "Backend"],
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      featured: false,
    },
    {
      id: 5,
      name: "Emily Rodriguez",
      department: "Cybersecurity",
      bio: "Security enthusiast and ethical hacker focused on application security",
      projects: 4,
      completedProjects: 4,
      achievements: 6,
      categories: ["Cybersecurity", "Backend"],
      image:
        "https://images.unsplash.com/photo-1517321318423-f06f70570ce0?w=400&h=400&fit=crop",
      featured: false,
    },
    {
      id: 6,
      name: "David Kumar",
      department: "Information Technology",
      bio: "DevOps engineer and infrastructure specialist",
      projects: 5,
      completedProjects: 5,
      achievements: 5,
      categories: ["DevOps", "Cloud", "Backend"],
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      featured: false,
    },
  ];

  const categories = [
    "all",
    "Web Application",
    "Mobile App",
    "Game Development",
    "Data Science",
    "AI",
    "Machine Learning",
    "UI/UX Design",
  ];

  const departments = [
    "all",
    "Computer Science",
    "Information Technology",
    "Software Engineering",
    "Cybersecurity",
  ];

  const filteredPortfolios = portfolios.filter((portfolio) => {
    const matchesSearch =
      portfolio.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      portfolio.bio.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      portfolio.categories.includes(selectedCategory);

    const matchesDept =
      selectedDept === "all" || portfolio.department === selectedDept;

    return matchesSearch && matchesCategory && matchesDept;
  });

  const featuredPortfolios = filteredPortfolios.filter((p) => p.featured);
  const otherPortfolios = filteredPortfolios.filter((p) => !p.featured);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <div className="bg-gradient-to-b from-primary/10 to-background border-b border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Student Portfolios
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Discover amazing projects from talented students. Explore their
              work, see their progress, and get inspired.
            </p>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white border-b border-border sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                <Input
                  type="text"
                  placeholder="Search by student name or bio..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>

              {/* Filter Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Filter className="w-4 h-4 inline mr-2" />
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1 rounded-full text-sm transition ${
                          selectedCategory === cat
                            ? "bg-primary text-white"
                            : "bg-background border border-border text-foreground hover:bg-background/80"
                        }`}
                      >
                        {cat === "all"
                          ? "All Categories"
                          : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Code className="w-4 h-4 inline mr-2" />
                    Department
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        onClick={() => setSelectedDept(dept)}
                        className={`px-3 py-1 rounded-full text-sm transition ${
                          selectedDept === dept
                            ? "bg-secondary text-white"
                            : "bg-background border border-border text-foreground hover:bg-background/80"
                        }`}
                      >
                        {dept === "all" ? "All Departments" : dept}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Portfolios */}
        {featuredPortfolios.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-500" />
                Featured Portfolios
              </h2>
              <p className="text-foreground/70">
                Showcase of outstanding student portfolios
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {featuredPortfolios.map((portfolio) => (
                <Card
                  key={portfolio.id}
                  className="overflow-hidden hover:shadow-xl transition"
                >
                  <div className="aspect-video overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                    <img
                      src={portfolio.image}
                      alt={portfolio.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">
                          {portfolio.name}
                        </h3>
                        <p className="text-sm text-foreground/70">
                          {portfolio.department}
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                        {portfolio.name.charAt(0)}
                      </div>
                    </div>

                    <p className="text-foreground/70 text-sm mb-4">
                      {portfolio.bio}
                    </p>

                    <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-border">
                      <div className="text-center">
                        <p className="text-lg font-bold text-foreground">
                          {portfolio.projects}
                        </p>
                        <p className="text-xs text-foreground/70">Projects</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-foreground">
                          {portfolio.completedProjects}
                        </p>
                        <p className="text-xs text-foreground/70">Completed</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-foreground">
                          {portfolio.achievements}
                        </p>
                        <p className="text-xs text-foreground/70">Badges</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {portfolio.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                        >
                          {cat}
                        </span>
                      ))}
                      {portfolio.categories.length > 2 && (
                        <span className="inline-block px-2 py-1 bg-background text-foreground/70 text-xs rounded">
                          +{portfolio.categories.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1 bg-primary hover:bg-primary/90">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Portfolio
                      </Button>
                      <Button
                        variant="outline"
                        className="border-border"
                        size="icon"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Portfolios Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {filteredPortfolios.length === 0
                ? "No Portfolios Found"
                : `All Portfolios (${filteredPortfolios.length})`}
            </h2>
            {filteredPortfolios.length === 0 && (
              <p className="text-foreground/70">
                Try adjusting your filters to find more portfolios
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPortfolios.map((portfolio) => (
              <Card
                key={portfolio.id}
                className="overflow-hidden hover:shadow-lg transition flex flex-col"
              >
                <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src={portfolio.image}
                    alt={portfolio.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {portfolio.name}
                      </h3>
                      <p className="text-xs text-foreground/70">
                        {portfolio.department}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      {portfolio.name.charAt(0)}
                    </div>
                  </div>

                  <p className="text-foreground/70 text-sm mb-3 line-clamp-2">
                    {portfolio.bio}
                  </p>

                  <div className="grid grid-cols-3 gap-2 mb-3 pb-3 border-b border-border text-center">
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {portfolio.projects}
                      </p>
                      <p className="text-xs text-foreground/70">Projects</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {portfolio.completedProjects}
                      </p>
                      <p className="text-xs text-foreground/70">Done</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {portfolio.achievements}
                      </p>
                      <p className="text-xs text-foreground/70">Badges</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {portfolio.categories.slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs rounded"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full border-border mt-auto"
                    size="sm"
                  >
                    <ExternalLink className="w-3 h-3 mr-2" />
                    View
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredPortfolios.length === 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-background rounded-full mb-4">
              <User className="w-8 h-8 text-foreground/50" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No portfolios found
            </h3>
            <p className="text-foreground/70 mb-6 max-w-md">
              Try adjusting your search filters or check back later for more
              portfolios.
            </p>
            <Button
              variant="outline"
              className="border-border"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedDept("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
