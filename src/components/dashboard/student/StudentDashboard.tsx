"use client";

import { useState, useMemo } from 'react';
import { useAppContext } from "@/context/AppContext";
import Timetable from "@/components/shared/Timetable";
import StudentScanModal from "@/components/shared/StudentScanModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, Percent, CalendarCheck, BookCheck } from "lucide-react";

export default function StudentDashboard() {
  const { user, finalSchedule, attendance, batches, subjects } = useAppContext();
  const [isScanModalOpen, setScanModalOpen] = useState(false);

  const { attendancePercentage, attendedClasses, totalClasses } = useMemo(() => {
    if (!user || !user.batch) return { attendancePercentage: 0, attendedClasses: 0, totalClasses: 0 };
    
    const studentBatch = batches.find(b => b.name === user.batch);
    if (!studentBatch) return { attendancePercentage: 0, attendedClasses: 0, totalClasses: 0 };

    const totalScheduledClasses = studentBatch.subjects.reduce((sum, sName) => {
        const subj = subjects.find(s => s.name === sName);
        return sum + (subj ? subj.classesPerWeek : 0);
    }, 0) * 4; // Assuming a 4-week month for a rough total

    const attended = Object.keys(attendance).filter(key => key.startsWith(user.id)).length;
    
    const percentage = totalScheduledClasses > 0 ? ((attended / totalScheduledClasses) * 100) : 0;
    
    return { 
      attendancePercentage: Math.min(100, parseFloat(percentage.toFixed(1))), 
      attendedClasses: attended,
      totalClasses: totalScheduledClasses
    };
  }, [user, attendance, batches, subjects]);


  if (!user || !finalSchedule || !user.batch) {
    return <div>Loading student data...</div>;
  }
  
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todaysClasses = Object.values(finalSchedule[today] || {}).flat().filter(c => c.batch === user.batch).length;

  const stats = [
    { title: "Attendance", value: `${attendancePercentage}%`, icon: <Percent className="text-primary" /> },
    { title: "Classes Today", value: todaysClasses, icon: <CalendarCheck className="text-primary" /> },
    { title: "Mark Attendance", value: "Quick Scan", icon: <QrCode className="text-primary" /> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map(stat => (
            <Card key={stat.title} className={stat.title === "Mark Attendance" ? "cursor-pointer hover:bg-muted" : ""} onClick={() => stat.title === "Mark Attendance" && setScanModalOpen(true)}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    {stat.icon}
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
            </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>My Timetable</CardTitle>
            </CardHeader>
            <CardContent>
              <Timetable schedule={finalSchedule} filterType="batch" filterName={user.batch} />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>My Attendance</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground">Overall Percentage</p>
                    <p className="text-5xl font-bold text-primary">{attendancePercentage}%</p>
                    <p className="text-sm text-muted-foreground mt-2">{attendedClasses} / {totalClasses} classes attended (approx.)</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Mark Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button className="w-full" onClick={() => setScanModalOpen(true)}>
                        <QrCode className="mr-2 h-4 w-4" /> Scan QR Code for Class
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
      <StudentScanModal 
        isOpen={isScanModalOpen}
        onClose={() => setScanModalOpen(false)}
      />
    </div>
  );
}
