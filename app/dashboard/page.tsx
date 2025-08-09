'use client';

import { useState } from 'react';
import { Plus, Calendar, Target, TrendingUp, Zap, MessageCircle, Award, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import HabitCard from '@/components/habits/HabitCard';
import CreateHabitDialog from '@/components/habits/CreateHabitDialog';
import MoodTracker from '@/components/mood/MoodTracker';
import AIChat from '@/components/ai/AIChat';
import Navigation from '@/components/layout/Navigation';

export default function Dashboard() {
  const [showCreateHabit, setShowCreateHabit] = useState(false);
  const [habits, setHabits] = useState([
    {
      id: 1,
      name: 'Morning Meditation',
      frequency: 'daily',
      streak: 7,
      completedToday: true,
      category: 'wellness',
      color: 'purple',
      progress: 85,
    },
    {
      id: 2,
      name: 'Read 20 Pages',
      frequency: 'daily',
      streak: 3,
      completedToday: false,
      category: 'learning',
      color: 'blue',
      progress: 60,
    },
    {
      id: 3,
      name: 'Workout',
      frequency: 'weekly',
      streak: 2,
      completedToday: false,
      category: 'fitness',
      color: 'green',
      progress: 40,
    },
  ]);

  const [userStats] = useState({
    totalHabits: 8,
    completedToday: 5,
    currentStreak: 12,
    level: 3,
    points: 1250,
    weeklyProgress: 78,
  });

  const toggleHabit = (habitId: number) => {
    setHabits(habits.map(habit => 
      habit.id === habitId 
        ? { 
            ...habit, 
            completedToday: !habit.completedToday,
            streak: !habit.completedToday ? habit.streak + 1 : habit.streak - 1,
            progress: !habit.completedToday ? Math.min(100, habit.progress + 10) : Math.max(0, habit.progress - 10)
          }
        : habit
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Good morning, Alex! 🌟
          </h1>
          <p className="text-gray-600">
            You're doing great! Let's keep building those positive habits.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Habits</p>
                  <p className="text-2xl font-bold">{userStats.totalHabits}</p>
                </div>
                <Target className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Completed Today</p>
                  <p className="text-2xl font-bold">{userStats.completedToday}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold">{userStats.currentStreak}</p>
                </div>
                <Zap className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Level</p>
                  <p className="text-2xl font-bold">{userStats.level}</p>
                </div>
                <Award className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Progress */}
        <Card className="mb-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This week's completion rate</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {userStats.weeklyProgress}%
                </Badge>
              </div>
              <Progress value={userStats.weeklyProgress} className="h-3" />
              <p className="text-sm text-gray-600">
                You're {userStats.weeklyProgress}% through your weekly goals. Keep it up!
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Habits */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Habits */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Today's Habits</h2>
                <Button 
                  onClick={() => setShowCreateHabit(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Habit
                </Button>
              </div>
              
              <div className="grid gap-4">
                {habits.map((habit) => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    onToggle={() => toggleHabit(habit.id)}
                  />
                ))}
              </div>
            </div>

            {/* Mood Tracker */}
            <MoodTracker />
          </div>

          {/* Right Column - AI Chat */}
          <div>
            <AIChat />
          </div>
        </div>
      </div>

      <CreateHabitDialog 
        open={showCreateHabit}
        onOpenChange={setShowCreateHabit}
        onCreateHabit={(habit) => {
          setHabits([...habits, { 
            ...habit, 
            id: habits.length + 1, 
            completedToday: false, 
            streak: 0,
            progress: 0 
          }]);
          setShowCreateHabit(false);
        }}
      />
    </div>
  );
}