'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Calendar, Target, Award, BarChart3, Activity } from 'lucide-react';
import Navigation from '@/components/layout/Navigation';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('week');

  const analytics = {
    weeklyStats: {
      habitsCompleted: 28,
      totalHabits: 35,
      completionRate: 80,
      streakDays: 12,
      perfectDays: 3,
    },
    habitPerformance: [
      { name: 'Morning Meditation', completed: 7, total: 7, percentage: 100, color: 'purple' },
      { name: 'Read 20 Pages', completed: 5, total: 7, percentage: 71, color: 'blue' },
      { name: 'Exercise', completed: 4, total: 7, percentage: 57, color: 'green' },
      { name: 'Journaling', completed: 6, total: 7, percentage: 86, color: 'orange' },
      { name: 'Water Intake', completed: 7, total: 7, percentage: 100, color: 'cyan' },
    ],
    moodCorrelation: [
      { mood: 'Very Happy', habitSuccess: 95, color: 'blue' },
      { mood: 'Happy', habitSuccess: 82, color: 'green' },
      { mood: 'Okay', habitSuccess: 68, color: 'yellow' },
      { mood: 'Sad', habitSuccess: 45, color: 'orange' },
      { mood: 'Very Sad', habitSuccess: 28, color: 'red' },
    ],
  };

  const colorVariants = {
    purple: 'from-purple-500 to-purple-600',
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    cyan: 'from-cyan-500 to-cyan-600',
    yellow: 'from-yellow-500 to-yellow-600',
    red: 'from-red-500 to-red-600',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-0">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Insights</h1>
          <p className="text-gray-600">
            Understand your patterns and optimize your habit-building journey.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Completion Rate</p>
                  <p className="text-2xl font-bold">{analytics.weeklyStats.completionRate}%</p>
                </div>
                <Target className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Current Streak</p>
                  <p className="text-2xl font-bold">{analytics.weeklyStats.streakDays}</p>
                </div>
                <Activity className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Perfect Days</p>
                  <p className="text-2xl font-bold">{analytics.weeklyStats.perfectDays}</p>
                </div>
                <Award className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Habits Done</p>
                  <p className="text-2xl font-bold">{analytics.weeklyStats.habitsCompleted}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Habit Performance */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Habit Performance This Week
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {analytics.habitPerformance.map((habit, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${colorVariants[habit.color as keyof typeof colorVariants]}`} />
                      <span className="font-medium text-gray-900">{habit.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">
                        {habit.completed}/{habit.total}
                      </span>
                      <Badge variant={habit.percentage >= 80 ? 'default' : 'secondary'}>
                        {habit.percentage}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={habit.percentage} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Mood-Habit Correlation */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                Mood vs Habit Success
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                How your mood affects habit completion rates
              </p>
              {analytics.moodCorrelation.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">{item.mood}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32">
                      <Progress value={item.habitSuccess} className="h-2" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-10">
                      {item.habitSuccess}%
                    </span>
                  </div>
                </div>
              ))}
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  💡 <strong>Insight:</strong> Your habit success rate is 67% higher when you're feeling happy or very happy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              AI Insights & Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">🎯 Optimal Timing</h4>
                <p className="text-sm text-purple-100">
                  Your reading habit has a 89% success rate when done between 2-4 PM. Consider adjusting your schedule.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">🔥 Streak Protection</h4>
                <p className="text-sm text-purple-100">
                  Mondays are your weakest day. Set extra reminders or reduce habit difficulty on Mondays.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">📈 Growth Opportunity</h4>
                <p className="text-sm text-purple-100">
                  You're ready for a new challenge! Consider adding a 5-minute gratitude practice.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="font-semibold mb-2">💪 Strength Pattern</h4>
                <p className="text-sm text-purple-100">
                  Your meditation consistency is excellent. Use this as momentum for other habits.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}