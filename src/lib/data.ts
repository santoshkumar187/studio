import type { User, Classroom, Subject, Faculty, Batch, Schedule } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', role: "admin", username: "admin", password: "password", name: "Admin User" },
  { id: '2', role: "faculty", username: "varsha", password: "password", name: "Ms. Varsha A" },
  { id: '3', role: "student", username: "student01", password: "password", name: "Student 01", batch: "VII-CSE-C" },
];

export const DEMO_CLASSROOMS: Classroom[] = [
    { id: 'c1', name: 'Room-205', capacity: 60, type: 'classroom' }, 
    { id: 'c2', name: 'CSE Lab 1', capacity: 30, type: 'lab' }
];

export const DEMO_SUBJECTS: Subject[] = [
    { id: 's1', name: 'Cloud Computing', classesPerWeek: 4, type: 'Lecture' }, 
    { id: 's2', name: 'Adv DBMS', classesPerWeek: 4, type: 'Lecture' }, 
    { id: 's3', name: 'Big Data', classesPerWeek: 3, type: 'Lab' }
];

export const DEMO_FACULTIES: Faculty[] = [
    { id: 'f1', name: 'Ms. Varsha A', subjects: ['Cloud Computing'] }, 
    { id: 'f2', name: 'Ms. Preethika S', subjects: ['Adv DBMS', 'Big Data'] }
];

export const DEMO_BATCHES: Batch[] = [
    { id: 'b1', name: 'VII-CSE-C', size: 55, subjects: ['Cloud Computing', 'Adv DBMS', 'Big Data'] }
];

export const DEMO_SCHEDULE: Schedule = {
  "Monday": {
    "1": [{ batch: "VII-CSE-C", subject: "Cloud Computing", faculty: "Ms. Varsha A", classroom: "Room-205" }],
    "2": [{ batch: "VII-CSE-C", subject: "Adv DBMS", faculty: "Ms. Preethika S", classroom: "Room-205" }],
    "4": [{ batch: "VII-CSE-C", subject: "Big Data", faculty: "Ms. Preethika S", classroom: "CSE Lab 1" }]
  },
  "Tuesday": {
    "1": [{ batch: "VII-CSE-C", subject: "Adv DBMS", faculty: "Ms. Preethika S", classroom: "Room-205" }],
    "2": [{ batch: "VII-CSE-C", subject: "Cloud Computing", faculty: "Ms. Varsha A", classroom: "Room-205" }]
  },
  "Wednesday": {
    "1": [{ batch: "VII-CSE-C", subject: "Cloud Computing", faculty: "Ms. Varsha A", classroom: "Room-205" }],
    "3": [{ batch: "VII-CSE-C", subject: "Big Data", faculty: "Ms. Preethika S", classroom: "CSE Lab 1" }]
  },
  "Thursday": {
      "2": [{ batch: "VII-CSE-C", subject: "Adv DBMS", faculty: "Ms. Preethika S", classroom: "Room-205" }],
      "4": [{ batch: "VII-CSE-C", subject: "Cloud Computing", faculty: "Ms. Varsha A", classroom: "Room-205" }]
  },
  "Friday": {
      "1": [{ batch: "VII-CSE-C", subject: "Big Data", faculty: "Ms. Preethika S", classroom: "CSE Lab 1" }],
      "2": [{ batch: "VII-CSE-C", subject: "Adv DBMS", faculty: "Ms. Preethika S", classroom: "Room-205" }]
  }
};
