"use client";

import { useAppContext } from "@/context/AppContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Presentation, Book, Users, GraduationCap, PlusCircle, Trash2, SlidersHorizontal, RefreshCw } from "lucide-react";

export default function InputDataTab() {
  const { classrooms, subjects, faculties, batches, addItem, removeItem, resetDemoData } = useAppContext();

  const renderList = (items: any[], type: 'classrooms' | 'subjects' | 'faculties' | 'batches', renderItem: (item: any) => React.ReactNode) => {
    if (items.length === 0) {
      return <div className="text-center text-muted-foreground text-sm p-4 border-2 border-dashed rounded-lg">No {type} added yet.</div>;
    }
    return items.map((item) => (
      <div key={item.id} className="flex justify-between items-center p-3 bg-background rounded-lg border shadow-sm hover:shadow-md transition-shadow">
        {renderItem(item)}
        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => removeItem(type, item.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ));
  };
  
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>, type: any, processingFn: (form: HTMLFormElement) => any) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = processingFn(form);
    if(data) {
      addItem(type, data);
      form.reset();
    }
  };

  return (
    <div className="space-y-6 py-6">
      <Accordion type="single" collapsible className="w-full space-y-4">
        {/* Classrooms */}
        <AccordionItem value="classrooms" className="border-none">
          <Card>
            <AccordionTrigger className="p-6 hover:no-underline">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Presentation className="text-primary" /> Classrooms &amp; Labs <span className="text-sm font-normal text-muted-foreground ml-2">({classrooms.length})</span>
                </h3>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-0">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <form onSubmit={(e) => handleFormSubmit(e, 'classrooms', form => ({ name: form.classroomName.value, capacity: parseInt(form.classroomCapacity.value), type: form.classroomType.value }))} className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2"><PlusCircle className="text-accent h-5 w-5" />Add Classroom</h4>
                        <div><Label htmlFor="classroomName">Name</Label><Input id="classroomName" name="classroomName" required /></div>
                        <div><Label htmlFor="classroomCapacity">Capacity</Label><Input id="classroomCapacity" name="classroomCapacity" type="number" required /></div>
                        <div><Label htmlFor="classroomType">Type</Label>
                        <Select name="classroomType" defaultValue="classroom">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="classroom">Classroom</SelectItem><SelectItem value="lab">Lab</SelectItem><SelectItem value="seminar">Seminar Hall</SelectItem></SelectContent>
                        </Select></div>
                        <Button type="submit" className="w-full">Add Classroom</Button>
                    </form>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Current Classrooms</h4>
                        <ScrollArea className="h-72"><div className="space-y-2 pr-4">{renderList(classrooms, 'classrooms', c => <div><div className="font-semibold">{c.name}</div><div className="text-sm text-muted-foreground">Capacity: {c.capacity} &bull; {c.type}</div></div>)}</div></ScrollArea>
                    </div>
                </div>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* Subjects */}
        <AccordionItem value="subjects" className="border-none">
           <Card>
            <AccordionTrigger className="p-6 hover:no-underline">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Book className="text-primary" /> Subjects <span className="text-sm font-normal text-muted-foreground ml-2">({subjects.length})</span>
                </h3>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-0">
                 <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <form onSubmit={(e) => handleFormSubmit(e, 'subjects', form => ({ name: form.subjectName.value, classesPerWeek: parseInt(form.classesPerWeek.value), type: form.subjectType.value }))} className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2"><PlusCircle className="text-accent h-5 w-5" />Add Subject</h4>
                        <div><Label htmlFor="subjectName">Name</Label><Input id="subjectName" name="subjectName" required /></div>
                        <div><Label htmlFor="classesPerWeek">Classes/Week</Label><Input id="classesPerWeek" name="classesPerWeek" type="number" required /></div>
                        <div><Label htmlFor="subjectType">Type</Label>
                        <Select name="subjectType" defaultValue="Lecture">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="Lecture">Lecture</SelectItem><SelectItem value="Lab">Lab</SelectItem></SelectContent>
                        </Select></div>
                        <Button type="submit" className="w-full">Add Subject</Button>
                    </form>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Current Subjects</h4>
                        <ScrollArea className="h-72"><div className="space-y-2 pr-4">{renderList(subjects, 'subjects', s => <div><div className="font-semibold">{s.name}</div><div className="text-sm text-muted-foreground">{s.classesPerWeek} classes/week &bull; {s.type}</div></div>)}</div></ScrollArea>
                    </div>
                </div>
            </AccordionContent>
          </Card>
        </AccordionItem>
        
        {/* Faculty */}
         <AccordionItem value="faculties" className="border-none">
           <Card>
            <AccordionTrigger className="p-6 hover:no-underline">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <Users className="text-primary" /> Faculty <span className="text-sm font-normal text-muted-foreground ml-2">({faculties.length})</span>
                </h3>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-0">
                 <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <form onSubmit={(e) => handleFormSubmit(e, 'faculties', form => ({ name: form.facultyName.value, subjects: Array.from(form.querySelectorAll('[name=facultySubjects]:checked')).map((el: any) => el.value) }))} className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2"><PlusCircle className="text-accent h-5 w-5" />Add Faculty</h4>
                        <div><Label htmlFor="facultyName">Name</Label><Input id="facultyName" name="facultyName" required /></div>
                        <div><Label>Subjects</Label><ScrollArea className="h-32 border rounded-md p-4">
                            {subjects.map(s => <div key={s.id} className="flex items-center space-x-2 my-1"><Checkbox id={`f-${s.id}`} name="facultySubjects" value={s.name} /><label htmlFor={`f-${s.id}`}>{s.name}</label></div>)}
                        </ScrollArea></div>
                        <Button type="submit" className="w-full">Add Faculty</Button>
                    </form>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Current Faculty</h4>
                        <ScrollArea className="h-72"><div className="space-y-2 pr-4">{renderList(faculties, 'faculties', f => <div><div className="font-semibold">{f.name}</div><div className="text-sm text-muted-foreground">{f.subjects.join(', ')}</div></div>)}</div></ScrollArea>
                    </div>
                </div>
            </AccordionContent>
          </Card>
        </AccordionItem>

        {/* Batches */}
        <AccordionItem value="batches" className="border-none">
           <Card>
            <AccordionTrigger className="p-6 hover:no-underline">
                <h3 className="text-xl font-bold flex items-center gap-3">
                  <GraduationCap className="text-primary" /> Batches <span className="text-sm font-normal text-muted-foreground ml-2">({batches.length})</span>
                </h3>
            </AccordionTrigger>
            <AccordionContent className="p-6 pt-0">
                 <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    <form onSubmit={(e) => handleFormSubmit(e, 'batches', form => ({ name: form.batchName.value, size: parseInt(form.batchSize.value), subjects: Array.from(form.querySelectorAll('[name=batchSubjects]:checked')).map((el: any) => el.value) }))} className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2"><PlusCircle className="text-accent h-5 w-5" />Add Batch</h4>
                        <div><Label htmlFor="batchName">Name</Label><Input id="batchName" name="batchName" required /></div>
                        <div><Label htmlFor="batchSize">Size</Label><Input id="batchSize" name="batchSize" type="number" required /></div>
                        <div><Label>Subjects</Label><ScrollArea className="h-32 border rounded-md p-4">
                            {subjects.map(s => <div key={s.id} className="flex items-center space-x-2 my-1"><Checkbox id={`b-${s.id}`} name="batchSubjects" value={s.name} /><label htmlFor={`b-${s.id}`}>{s.name}</label></div>)}
                        </ScrollArea></div>
                        <Button type="submit" className="w-full">Add Batch</Button>
                    </form>
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Current Batches</h4>
                        <ScrollArea className="h-72"><div className="space-y-2 pr-4">{renderList(batches, 'batches', b => <div><div className="font-semibold">{b.name}</div><div className="text-sm text-muted-foreground">{b.size} students &bull; {b.subjects.length} subjects</div></div>)}</div></ScrollArea>
                    </div>
                </div>
            </AccordionContent>
          </Card>
        </AccordionItem>
      </Accordion>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3"><SlidersHorizontal className="text-primary"/> General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <p className="text-muted-foreground text-sm">Configure constraints for schedule generation.</p>
            <Button onClick={resetDemoData} variant="outline"><RefreshCw className="mr-2 h-4 w-4"/> Reset to Demo Data</Button>
        </CardContent>
      </Card>
    </div>
  );
}
