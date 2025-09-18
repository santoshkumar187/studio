"use client";

import { useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import Timetable from '@/components/shared/Timetable';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Lightbulb, RefreshCw } from 'lucide-react';
import { suggestScheduleImprovements } from '@/ai/flows/suggest-schedule-improvements';
import { useToast } from '@/hooks/use-toast';

export default function ReviewTab() {
  const { finalSchedule, batches, classrooms, faculties, subjects } = useAppContext();
  const [selectedBatch, setSelectedBatch] = useState<string | undefined>(batches[0]?.name);
  const [aiSuggestions, setAiSuggestions] = useState('');
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    if (!finalSchedule) {
      toast({ variant: 'destructive', title: 'Error', description: 'Generate a schedule first.' });
      return;
    }
    setIsLoadingSuggestions(true);
    setAiSuggestions('');
    try {
      const result = await suggestScheduleImprovements({
        schedule: JSON.stringify(finalSchedule),
        classrooms: JSON.stringify(classrooms),
        faculties: JSON.stringify(faculties),
        batches: JSON.stringify(batches),
        subjects: JSON.stringify(subjects),
      });
      setAiSuggestions(result.suggestions);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'AI Error', description: 'Could not get suggestions.' });
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  return (
    <div className="py-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Final Timetable</CardTitle>
          <CardDescription>
            This is the approved timetable. Select a batch to view its schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {finalSchedule ? (
            <div className="space-y-4">
              <Select onValueChange={setSelectedBatch} defaultValue={selectedBatch}>
                <SelectTrigger className="w-full md:w-[280px]">
                  <SelectValue placeholder="Select a batch" />
                </SelectTrigger>
                <SelectContent>
                  {batches.map(batch => (
                    <SelectItem key={batch.id} value={batch.name}>{batch.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div id="timetable-to-export">
                {selectedBatch && (
                  <Timetable schedule={finalSchedule} filterType="batch" filterName={selectedBatch} />
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
              <p>No timetable has been generated and approved yet.</p>
              <p className="text-sm">Go to the 'Generate' tab to create one.</p>
            </div>
          )}
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            AI-Powered Schedule Optimizer
          </CardTitle>
          <CardDescription>
            Get suggestions from AI to improve the current schedule for better resource utilization and fewer conflicts.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGetSuggestions} disabled={isLoadingSuggestions || !finalSchedule}>
            {isLoadingSuggestions ? <><RefreshCw className="mr-2 h-4 w-4 animate-spin" />Analyzing...</> : <><Lightbulb className="mr-2 h-4 w-4" />Get Suggestions</>}
          </Button>
          {aiSuggestions && (
            <Alert>
              <AlertTitle>Improvement Suggestions</AlertTitle>
              <AlertDescription className="whitespace-pre-wrap">{aiSuggestions}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
