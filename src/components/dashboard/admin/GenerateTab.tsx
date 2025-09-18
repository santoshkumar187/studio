"use client";

import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DEMO_SCHEDULE } from "@/lib/data";

export default function GenerateTab() {
  const [isLoading, setIsLoading] = useState(false);
  const { setFinalSchedule } = useAppContext();
  const { toast } = useToast();

  const handleGenerate = () => {
    setIsLoading(true);
    // Simulate generation delay
    setTimeout(() => {
      // In a real app, this would be the result of a complex algorithm.
      // We are using the mock demo schedule.
      setFinalSchedule(DEMO_SCHEDULE);
      setIsLoading(false);
      toast({
        title: "Schedule Generated!",
        description: "A new timetable has been successfully generated and is ready for review.",
      });
    }, 2000);
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="max-w-lg mx-auto text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
            <Settings className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="mt-4">Ready to Generate?</CardTitle>
          <CardDescription>
            Click the button below to run the optimization algorithm and create timetables for all batches.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="lg" onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Timetables"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
