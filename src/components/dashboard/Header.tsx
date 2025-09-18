"use client";

import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const { user, logout } = useAppContext();

  if (!user) {
    return null;
  }

  const getTitle = () => {
    switch (user.role) {
      case "admin":
        return "Admin Dashboard";
      case "faculty":
        return "Faculty Dashboard";
      case "student":
        return "Student Dashboard";
      default:
        return "Dashboard";
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <h1 className="text-xl sm:text-2xl font-bold font-headline tracking-tight">
          {getTitle()}
        </h1>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <span className="text-sm font-medium hidden sm:inline">
            Welcome, {user.name}!
          </span>
          <ThemeToggle />
          <Button onClick={logout} variant="destructive">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
