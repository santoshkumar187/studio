"use client";

import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import Timetable from "@/components/shared/Timetable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, CalendarDays, BookOpenCheck } from "lucide-react";
import QrCodeModal from "@/components/shared/QrCodeModal";
import { generateUniqueQrCode } from "@/ai/flows/generate-unique-qr-code";
import { useToast } from "@/hooks/use-toast";

export default function FacultyDashboard() {
  const { user, finalSchedule } = useAppContext();
  const [isQrModalOpen, setQrModalOpen] = useState(false);
  const [qrCodeData, setQrCodeData] = useState<{data: string, info: string} | null>(null);
  const { toast } = useToast();

  if (!user || !finalSchedule) {
    return <div>Loading faculty data...</div>;
  }

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todaysClasses = Object.entries(finalSchedule[today] || {})
    .map(([period, sessions]) => {
      const classInfo = sessions.find(c => c.faculty === user.name);
      return classInfo ? { ...classInfo, period: parseInt(period) } : null;
    })
    .filter(Boolean)
    .sort((a,b) => a!.period - b!.period);

  const handleGenerateQr = async (classInfo: any) => {
    const input = {
      classSessionId: `${today}-${classInfo.period}-${classInfo.batch}`,
      className: classInfo.subject,
      teacherName: user.name,
      timestamp: Date.now(),
    };

    try {
      const result = await generateUniqueQrCode(input);
      const info = `${classInfo.subject} | ${classInfo.batch} | Period ${classInfo.period}`;
      setQrCodeData({ data: result.qrCodeData, info });
      setQrModalOpen(true);
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "QR Generation Failed",
        description: "Could not generate a QR code. Please try again.",
      });
    }
  };

  const stats = [
    { title: "Today's Classes", value: todaysClasses.length, icon: <CalendarDays className="text-primary" /> },
    { title: "Weekly Classes", value: "View All", icon: <BookOpenCheck className="text-primary" /> },
    { title: "Generate QR", value: "For Attendance", icon: <QrCode className="text-primary" /> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map(stat => (
            <Card key={stat.title}>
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
              <CardTitle>Your Weekly Timetable</CardTitle>
            </CardHeader>
            <CardContent>
              <Timetable schedule={finalSchedule} filterType="faculty" filterName={user.name} />
            </CardContent>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Attendance Manager</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaysClasses.length > 0 ? (
                todaysClasses.map(classInfo => classInfo && (
                  <div key={classInfo.period} className="p-3 bg-background rounded-lg border">
                    <p className="font-semibold">{classInfo.subject} ({classInfo.batch})</p>
                    <p className="text-sm text-muted-foreground">Period {classInfo.period}</p>
                    <Button onClick={() => handleGenerateQr(classInfo)} className="w-full mt-2" size="sm">
                      <QrCode className="mr-2 h-4 w-4" />
                      Generate Attendance QR
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No classes scheduled for today.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      {qrCodeData && (
        <QrCodeModal 
            isOpen={isQrModalOpen}
            onClose={() => setQrModalOpen(false)}
            qrData={qrCodeData.data}
            info={qrCodeData.info}
        />
      )}
    </div>
  );
}
