"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import type { User, Classroom, Subject, Faculty, Batch, Schedule, AttendanceRecord, UserRole } from "@/lib/types";
import { MOCK_USERS, DEMO_CLASSROOMS, DEMO_SUBJECTS, DEMO_FACULTIES, DEMO_BATCHES, DEMO_SCHEDULE } from "@/lib/data";

interface AppContextType {
  user: User | null;
  loading: boolean;
  login: (role: UserRole, username: string) => boolean;
  logout: () => void;
  classrooms: Classroom[];
  subjects: Subject[];
  faculties: Faculty[];
  batches: Batch[];
  finalSchedule: Schedule | null;
  attendance: Record<string, AttendanceRecord>;
  addItem: (itemType: 'classrooms' | 'subjects' | 'faculties' | 'batches', item: any) => void;
  removeItem: (itemType: 'classrooms' | 'subjects' | 'faculties' | 'batches', itemId: string) => void;
  setFinalSchedule: (schedule: Schedule | null) => void;
  markAttendance: (day: string, period: number, subject: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [finalSchedule, setFinalSchedule] = useState<Schedule | null>(null);
  const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>({});

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("classpal-user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        if (parsedUser.role !== 'admin') {
          setFinalSchedule(DEMO_SCHEDULE); // Load demo schedule for faculty/student
        }
        resetDemoData();
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem("classpal-user");
    } finally {
      setLoading(false);
    }
  }, []);

  const resetDemoData = () => {
    setClassrooms(DEMO_CLASSROOMS);
    setSubjects(DEMO_SUBJECTS);
    setFaculties(DEMO_FACULTIES);
    setBatches(DEMO_BATCHES);
    setFinalSchedule(user?.role === 'admin' ? null : DEMO_SCHEDULE);
    setAttendance({});
    toast({ title: "Demo Data Loaded", description: "The application has been reset with the default demonstration data." });
  };

  const login = (role: UserRole, username: string): boolean => {
    const foundUser = MOCK_USERS.find(
      (u) => u.role === role && u.username === username
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("classpal-user", JSON.stringify(foundUser));
      if (foundUser.role !== 'admin') {
        setFinalSchedule(DEMO_SCHEDULE);
      } else {
         setFinalSchedule(null);
      }
      resetDemoData();
      router.push("/dashboard");
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setFinalSchedule(null);
    localStorage.removeItem("classpal-user");
    router.push("/");
    toast({ title: "Logged Out", description: "You have been successfully logged out." });
  };

  const addItem = (itemType: 'classrooms' | 'subjects' | 'faculties' | 'batches', item: any) => {
    const newItem = { ...item, id: new Date().toISOString() };
    switch (itemType) {
      case 'classrooms': setClassrooms(prev => [...prev, newItem]); break;
      case 'subjects': setSubjects(prev => [...prev, newItem]); break;
      case 'faculties': setFaculties(prev => [...prev, newItem]); break;
      case 'batches': setBatches(prev => [...prev, newItem]); break;
    }
    toast({ title: "Item Added", description: `${item.name} has been added successfully.` });
  };

  const removeItem = (itemType: 'classrooms' | 'subjects' | 'faculties' | 'batches', itemId: string) => {
    switch (itemType) {
      case 'classrooms': setClassrooms(prev => prev.filter(i => i.id !== itemId)); break;
      case 'subjects': setSubjects(prev => prev.filter(i => i.id !== itemId)); break;
      case 'faculties': setFaculties(prev => prev.filter(i => i.id !== itemId)); break;
      case 'batches': setBatches(prev => prev.filter(i => i.id !== itemId)); break;
    }
    toast({ title: "Item Removed", description: "The item has been removed.", variant: "destructive" });
  };
  
  const markAttendance = (day: string, period: number, subject: string) => {
    if (!user || user.role !== 'student') return;

    const key = `${user.id}-${day}-${period}`;
    if(attendance[key]) {
      toast({ title: "Already Marked", description: "Attendance for this class has already been marked.", variant: 'default' });
      return;
    }
    
    const newRecord: AttendanceRecord = {
      status: 'present',
      subject: subject,
      timestamp: new Date().toISOString(),
      day,
      period,
    };
    setAttendance(prev => ({...prev, [key]: newRecord}));
    toast({ title: "Attendance Marked!", description: `You are now marked present for ${subject}.`, className: "bg-green-500 text-white" });
  };


  const value = {
    user,
    loading,
    login,
    logout,
    classrooms,
    subjects,
    faculties,
    batches,
    finalSchedule,
    attendance,
    addItem,
    removeItem,
    setFinalSchedule,
    markAttendance,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
