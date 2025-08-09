'use client';

import { CheckCircle2, Circle, Flame, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HabitCardProps {
  habit: {
    id: number;
    name: string;
    frequency: string;
    streak: number;
    completedToday: boolean;
    category: string;
    color: string;
    progress: number;
  };
  onToggle: () => void;
}

const colorVariants = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
  orange: 'from-orange-500 to-orange-600',
  pink: 'from-pink-500 to-pink-600',
  indigo: 'from-indigo-500 to-indigo-600',
};

const categoryEmojis = {
  wellness: '🧘',
  fitness: '💪',
  learning: '📚',
  productivity: '⚡',
  social: '👥',
  creativity: '🎨',
};

export default function HabitCard({ habit, onToggle }: HabitCardProps) {
  const colorClass = colorVariants[habit.color as keyof typeof colorVariants];
  const emoji = categoryEmojis[habit.category as keyof typeof categoryEmojis] || '⭐';

  return (
    <Card className={cn(
      "transition-all duration-300 hover:shadow-lg border-0 bg-white/80 backdrop-blur-sm",
      habit.completedToday && "ring-2 ring-green-200"
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r",
              colorClass
            )}>
              <span className="text-white text-xl">{emoji}</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{habit.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {habit.frequency}
                </Badge>
                {habit.streak > 0 && (
                  <div className="flex items-center gap-1 text-orange-600">
                    <Flame className="w-3 h-3" />
                    <span className="text-xs font-medium">{habit.streak} streak</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className={cn(
              "w-12 h-12 rounded-full transition-all duration-200",
              habit.completedToday
                ? "text-green-600 hover:text-green-700"
                : "text-gray-400 hover:text-gray-600"
            )}
          >
            {habit.completedToday ? (
              <CheckCircle2 className="w-8 h-8" />
            ) : (
              <Circle className="w-8 h-8" />
            )}
          </Button>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Weekly Progress</span>
            <span className="text-sm font-medium text-gray-900">{habit.progress}%</span>
          </div>
          <Progress value={habit.progress} className="h-2" />
          
          {habit.completedToday && (
            <div className="flex items-center justify-center gap-2 text-green-600 bg-green-50 rounded-lg py-2">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">Completed today!</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}