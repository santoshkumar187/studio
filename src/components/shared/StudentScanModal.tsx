"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { CheckCircle } from "lucide-react";

interface StudentScanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StudentScanModal({ isOpen, onClose }: StudentScanModalProps) {
  const { user, finalSchedule, attendance, markAttendance } = useAppContext();

  if (!user || !finalSchedule) return null;

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todaysClasses = Object.entries(finalSchedule[today] || {})
    .map(([period, sessions]) => {
      const classInfo = sessions.find(c => c.batch === user.batch);
      return classInfo ? { ...classInfo, period: parseInt(period) } : null;
    })
    .filter(Boolean)
    .sort((a,b) => a!.period - b!.period);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Mark Attendance</DialogTitle>
          <DialogDescription>
            Select the class you're attending to mark your attendance. This simulates scanning a QR code.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[60vh] overflow-y-auto space-y-3 p-1">
          {todaysClasses.length > 0 ? (
            todaysClasses.map(classInfo => {
              if (!classInfo) return null;
              const attendanceKey = `${user.id}-${today}-${classInfo.period}`;
              const isMarked = !!attendance[attendanceKey];
              return (
                <div key={classInfo.period} className="p-4 bg-background rounded-lg border">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{classInfo.subject}</h4>
                      <p className="text-sm text-muted-foreground">Period {classInfo.period} • {classInfo.faculty}</p>
                    </div>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">{today}</span>
                  </div>
                  <Button 
                    className="w-full" 
                    disabled={isMarked}
                    onClick={() => {
                      markAttendance(today, classInfo.period, classInfo.subject);
                      onClose();
                    }}
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {isMarked ? "Attendance Marked" : "Mark as Present"}
                  </Button>
                </div>
              )
            })
          ) : (
            <div className="text-center text-muted-foreground py-12">
              <p>No classes scheduled for today.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
