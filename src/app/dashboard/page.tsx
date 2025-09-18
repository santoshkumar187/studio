"use client";

import { useAppContext } from "@/context/AppContext";
import AdminDashboard from "@/components/dashboard/admin/AdminDashboard";
import FacultyDashboard from "@/components/dashboard/faculty/FacultyDashboard";
import StudentDashboard from "@/components/dashboard/student/StudentDashboard";

export default function DashboardPage() {
  const { user } = useAppContext();

  if (!user) {
    // Layout handles skeleton and redirection
    return null;
  }

  switch (user.role) {
    case "admin":
      return <AdminDashboard />;
    case "faculty":
      return <FacultyDashboard />;
    case "student":
      return <StudentDashboard />;
    default:
      return <div>Invalid user role.</div>;
  }
}
