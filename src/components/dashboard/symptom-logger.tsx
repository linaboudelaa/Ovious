"use client";

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export function SymptomLogger() {
  const { toast } = useToast();
  const [intensity, setIntensity] = useState([5]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const symptom = formData.get('symptom');
    
    if (!symptom) {
        toast({
            title: "Uh oh!",
            description: "Please select a symptom to log.",
            variant: "destructive",
        });
        return;
    }

    toast({
      title: "Symptom Logged!",
      description: `You've logged "${symptom}" with an intensity of ${intensity[0]}.`,
    });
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
            <Label htmlFor="symptom-select">Symptom</Label>
            <Select name="symptom">
              <SelectTrigger id="symptom-select" className="w-full">
                <SelectValue placeholder="Select a symptom" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pain">Pain</SelectItem>
                <SelectItem value="Bloating">Bloating</SelectItem>
                <SelectItem value="Fatigue">Fatigue</SelectItem>
                <SelectItem value="Headache">Headache</SelectItem>
                <SelectItem value="Mood Swing">Mood Swing</SelectItem>
              </SelectContent>
            </Select>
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
