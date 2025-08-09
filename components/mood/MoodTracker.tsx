'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, TrendingUp } from 'lucide-react';

const moods = [
  { emoji: '😢', label: 'Very Sad', value: 1, color: 'text-red-500' },
  { emoji: '😞', label: 'Sad', value: 2, color: 'text-orange-500' },
  { emoji: '😐', label: 'Okay', value: 3, color: 'text-yellow-500' },
  { emoji: '😊', label: 'Happy', value: 4, color: 'text-green-500' },
  { emoji: '😄', label: 'Very Happy', value: 5, color: 'text-blue-500' },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [weeklyMoods] = useState([4, 3, 5, 4, 4, null, null]); // Past week's moods

  const handleMoodSelect = (mood: number) => {
    setSelectedMood(mood);
    // Here you would typically save to backend
  };

  const averageMood = weeklyMoods.filter(m => m !== null).reduce((a, b) => (a as number) + (b as number), 0) / weeklyMoods.filter(m => m !== null).length;

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-600" />
          Daily Mood Check-in
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {selectedMood ? (
          <div className="text-center space-y-4">
            <div className="text-6xl">
              {moods.find(m => m.value === selectedMood)?.emoji}
            </div>
            <p className="text-lg font-medium text-gray-900">
              You're feeling {moods.find(m => m.value === selectedMood)?.label.toLowerCase()} today
            </p>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Mood logged!
            </Badge>
            <Button
              variant="outline"
              onClick={() => setSelectedMood(null)}
              className="w-full"
            >
              Change Mood
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-gray-600 mb-4">
              How are you feeling today?
            </p>
            <div className="flex justify-center gap-3">
              {moods.map((mood) => (
                <Button
                  key={mood.value}
                  variant="ghost"
                  onClick={() => handleMoodSelect(mood.value)}
                  className="flex flex-col gap-1 h-auto p-3 hover:bg-blue-50"
                  title={mood.label}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-xs font-medium">{mood.label}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Weekly Mood Trend */}
        <div className="pt-4 border-t">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">This Week's Trend</span>
            <Badge variant="secondary" className="ml-auto">
              Avg: {averageMood.toFixed(1)}/5
            </Badge>
          </div>
          <div className="flex gap-1">
            {weeklyMoods.map((mood, index) => (
              <div
                key={index}
                className="flex-1 h-8 bg-gray-100 rounded flex items-center justify-center text-lg"
              >
                {mood ? moods.find(m => m.value === mood)?.emoji : '❓'}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}