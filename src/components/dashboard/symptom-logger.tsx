"use client";

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export function SymptomLogger() {
  const { toast } = useToast();
  const [symptoms, setSymptoms] = useState('');
  const [intensity, setIntensity] = useState([5]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    if (!symptoms || symptoms.trim() === '') {
        toast({
            title: "Uh oh!",
            description: "Please describe your symptoms.",
            variant: "destructive",
        });
        return;
    }

    const newLog = {
      symptoms: symptoms.trim(),
      intensity: intensity[0],
      date: new Date().toISOString(),
    };

    try {
      const existingLogs = JSON.parse(localStorage.getItem('symptomLogs') || '[]');
      // Keep the log to the last 20 entries to prevent localStorage from getting too large
      const updatedLogs = [...existingLogs, newLog].slice(-20); 
      localStorage.setItem('symptomLogs', JSON.stringify(updatedLogs));

      toast({
        title: "Symptom Logged!",
        description: `You've logged: "${newLog.symptoms}" with an intensity of ${newLog.intensity}.`,
      });

      // Clear form for next entry
      setSymptoms('');
      setIntensity([5]);
    } catch (error) {
      console.error("Failed to save symptom log to localStorage", error);
      toast({
        title: "Save Error",
        description: "Could not save your symptom log.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-full">
              <CalendarDays className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="font-headline text-xl">How are you feeling?</CardTitle>
              <CardDescription>Log your symptoms for today.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="symptoms-input">Symptom(s)</Label>
            <Textarea
              id="symptoms-input"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., Mild headache, feeling bloated"
              className="resize-none"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
                <Label>Intensity</Label>
                <span className="text-sm font-medium text-primary">{intensity[0]}</span>
            </div>
            <Slider
              value={intensity}
              onValueChange={setIntensity}
              max={10}
              step={1}
            />
             <div className="flex justify-between text-xs text-muted-foreground">
                <span>Mild</span>
                <span>Severe</span>
            </div>
          </div>
          <Button type="submit" className="w-full">
            Log Symptom
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
