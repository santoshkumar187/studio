export type UserRole = "admin" | "faculty" | "student";

export interface User {
  id: string;
  role: UserRole;
  username: string;
  password?: string;
  name: string;
  batch?: string;
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  type: "classroom" | "lab" | "seminar" | "auditorium";
}

export interface Subject {
  id: string;
  name: string;
  classesPerWeek: number;
  type: "Lecture" | "Lab" | "Tutorial" | "Project" | "Seminar";
}

export interface Faculty {
  id: string;
  name: string;
  subjects: string[];
}

export interface Batch {
  id: string;
  name: string;
  size: number;
  subjects: string[];
}

export interface ClassSession {
  batch: string;
  subject: string;
  faculty: string;
  classroom: string;
}

export interface Schedule {
  [day: string]: {
    [period: number]: ClassSession[];
  };
}

export interface AttendanceRecord {
  status: "present" | "absent";
  subject: string;
  timestamp: string;
  day: string;
  period: number;
}
