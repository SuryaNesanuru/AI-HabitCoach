'use client';

import { useState } from 'react';
import { Plus, Search, Filter, Calendar, Clock, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navigation from '@/components/layout/Navigation';
import HabitCard from '@/components/habits/HabitCard';
import CreateHabitDialog from '@/components/habits/CreateHabitDialog';

export default function Habits() {
  const [showCreateHabit, setShowCreateHabit] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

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
      description: '10 minutes of mindfulness meditation',
      bestTime: '7:00 AM',
      difficulty: 'Easy',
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
      description: 'Read personal development books',
      bestTime: '2:00 PM',
      difficulty: 'Medium',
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
      description: '45 minutes strength training',
      bestTime: '6:00 PM',
      difficulty: 'Hard',
    },
    {
      id: 4,
      name: 'Gratitude Journal',
      frequency: 'daily',
      streak: 12,
      completedToday: true,
      category: 'wellness',
      color: 'orange',
      progress: 92,
      description: 'Write 3 things I\'m grateful for',
      bestTime: '9:00 PM',
      difficulty: 'Easy',
    },
    {
      id: 5,
      name: 'Learn Spanish',
      frequency: 'daily',
      streak: 5,
      completedToday: false,
      category: 'learning',
      color: 'pink',
      progress: 71,
      description: '15 minutes with Duolingo',
      bestTime: '12:00 PM',
      difficulty: 'Medium',
    },
  ]);

  const toggleHabit = (habitId: number) => {
    setHabits(habits.map(habit => 
      habit.id === habitId 
        ? { 
            ...habit, 
            completedToday: !habit.completedToday,
            streak: !habit.completedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1),
            progress: !habit.completedToday ? Math.min(100, habit.progress + 5) : Math.max(0, habit.progress - 5)
          }
        : habit
    ));
  };

  const filteredHabits = habits.filter(habit => {
    const matchesSearch = habit.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || habit.frequency === activeTab;
    return matchesSearch && matchesTab;
  });

  const stats = {
    total: habits.length,
    daily: habits.filter(h => h.frequency === 'daily').length,
    weekly: habits.filter(h => h.frequency === 'weekly').length,
    completed: habits.filter(h => h.completedToday).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-0">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Habits</h1>
            <p className="text-gray-600">
              Manage and track all your habits in one place.
            </p>
          </div>
          <Button 
            onClick={() => setShowCreateHabit(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Habit
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-sm text-gray-600">Total Habits</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats.daily}</p>
              <p className="text-sm text-gray-600">Daily Habits</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats.weekly}</p>
              <p className="text-sm text-gray-600">Weekly Habits</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <Badge className="w-8 h-8 rounded-full bg-orange-600 text-white mx-auto mb-2 flex items-center justify-center text-lg">
                ✓
              </Badge>
              <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              <p className="text-sm text-gray-600">Completed Today</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search habits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Habit Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid grid-cols-3 w-full sm:w-auto">
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="daily">Daily ({stats.daily})</TabsTrigger>
            <TabsTrigger value="weekly">Weekly ({stats.weekly})</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Habits List */}
        <div className="grid gap-4">
          {filteredHabits.map((habit) => (
            <div key={habit.id} className="group">
              <HabitCard
                habit={habit}
                onToggle={() => toggleHabit(habit.id)}
              />
              
              {/* Additional Details */}
              <Card className="mt-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-gray-50/80 border-0">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Description:</span>
                      <p className="text-gray-600">{habit.description}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Best Time:</span>
                      <p className="text-gray-600">{habit.bestTime}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Difficulty:</span>
                      <Badge variant={
                        habit.difficulty === 'Easy' ? 'default' :
                        habit.difficulty === 'Medium' ? 'secondary' : 'outline'
                      }>
                        {habit.difficulty}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {filteredHabits.length === 0 && (
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No habits found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery ? 'Try adjusting your search terms.' : 'Start building better habits today!'}
            </p>
            <Button 
              onClick={() => setShowCreateHabit(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Habit
            </Button>
          </div>
        )}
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
            progress: 0,
            description: 'New habit description',
            bestTime: '9:00 AM',
            difficulty: 'Medium'
          }]);
          setShowCreateHabit(false);
        }}
      />
    </div>
  );
}