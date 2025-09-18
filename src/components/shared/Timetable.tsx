"use client";

import { Schedule } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "../ui/card";

interface TimetableProps {
  schedule: Schedule;
  filterType: 'batch' | 'faculty';
  filterName: string;
}

const WORKING_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIME_SLOTS = ["9-10 AM", "10-11 AM", "11-12 PM", "12-1 PM", "1-2 PM", "2-3 PM", "3-4 PM", "4-5 PM"];
const MAX_PERIODS = 8;


export default function Timetable({ schedule, filterType, filterName }: TimetableProps) {
  if (!schedule || !filterName) {
    return <p className="p-4 text-muted-foreground">Select an item to view the timetable.</p>;
  }

  return (
    <Card className="overflow-hidden">
        <div className="overflow-x-auto">
            <Table className="min-w-max">
            <TableHeader>
                <TableRow>
                <TableHead className="w-[100px]">Day/Time</TableHead>
                {TIME_SLOTS.map(slot => <TableHead key={slot} className="text-center">{slot}</TableHead>)}
                </TableRow>
            </TableHeader>
            <TableBody>
                {WORKING_DAYS.map(day => (
                <TableRow key={day}>
                    <TableCell className="font-medium">{day}</TableCell>
                    {Array.from({ length: MAX_PERIODS }, (_, i) => i + 1).map(period => {
                    const classInfo = schedule[day]?.[period]?.find(c => c[filterType] === filterName);
                    
                    if (classInfo) {
                        const subject = classInfo.subject;
                        const detail = filterType === 'batch' ? classInfo.faculty.split(' (')[0] : classInfo.batch;
                        const classroom = `CR: ${classInfo.classroom}`;
                        
                        return (
                        <TableCell key={period} className="text-center p-2 border bg-primary/10 dark:bg-primary/20">
                            <div className="font-bold text-primary-foreground dark:text-white">{subject}</div>
                            <div className="text-xs text-muted-foreground">{detail}</div>
                            <div className="text-xs text-muted-foreground">{classroom}</div>
                        </TableCell>
                        );
                    }
                    
                    return <TableCell key={period} className="text-center">-</TableCell>;
                    })}
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </div>
    </Card>
  );
}
