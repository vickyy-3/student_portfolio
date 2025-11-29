import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  department?: string;
  bio?: string;
  projects?: number;
  completedProjects?: number;
  achievements?: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    role: "student" | "admin"
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const DEMO_USERS = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    password: "demo123",
    role: "student" as const,
    department: "Computer Science",
    bio: "Full-stack developer passionate about AI",
    projects: 5,
    completedProjects: 5,
    achievements: 8,
  },
  {
    id: "2",
    name: "Alex Chen",
    email: "alex@example.com",
    password: "demo123",
    role: "student" as const,
    department: "Information Technology",
    bio: "Mobile app developer",
    projects: 4,
    completedProjects: 4,
    achievements: 6,
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "admin" as const,
    department: "Administration",
    bio: "Teacher and Project Reviewer",
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("projectsphere_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        localStorage.removeItem("projectsphere_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const foundUser = DEMO_USERS.find(
        (u) => u.email === email && u.password === password
      );

      if (!foundUser) {
        throw new Error("Invalid email or password");
      }

      const userData: User = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        department: foundUser.department,
        bio: foundUser.bio,
        projects: foundUser.projects,
        completedProjects: foundUser.completedProjects,
        achievements: foundUser.achievements,
      };

      localStorage.setItem("projectsphere_user", JSON.stringify(userData));
      setUser(userData);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    role: "student" | "admin"
  ) => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const existingUser = DEMO_USERS.find((u) => u.email === email);
      if (existingUser) {
        throw new Error("Email already exists");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        role,
        department: role === "student" ? "Computer Science" : "Administration",
        bio:
          role === "student"
            ? "New student at ProjectSphere"
            : "Teacher and Project Reviewer",
        projects: 0,
        completedProjects: 0,
        achievements: 0,
      };

      localStorage.setItem("projectsphere_user", JSON.stringify(newUser));
      setUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("projectsphere_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
