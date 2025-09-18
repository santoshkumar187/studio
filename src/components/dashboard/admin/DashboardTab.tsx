"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Presentation, Book, Users, GraduationCap } from "lucide-react";

export default function DashboardTab() {
  const { classrooms, subjects, faculties, batches } = useAppContext();

  const stats = [
    { title: "Classrooms", count: classrooms.length, icon: <Presentation className="h-8 w-8 text-primary" />, color: "text-cyan-500" },
    { title: "Subjects", count: subjects.length, icon: <Book className="h-8 w-8 text-primary" />, color: "text-emerald-500" },
    { title: "Faculty", count: faculties.length, icon: <Users className="h-8 w-8 text-primary" />, color: "text-sky-500" },
    { title: "Batches", count: batches.length, icon: <GraduationCap className="h-8 w-8 text-primary" />, color: "text-orange-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            {React.cloneElement(stat.icon, { className: `h-6 w-6 ${stat.color}` })}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.count}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
