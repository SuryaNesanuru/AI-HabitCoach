'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Settings, Bell, Crown, Target, Award, Calendar, Sparkles } from 'lucide-react';
import Navigation from '@/components/layout/Navigation';

export default function Profile() {
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    avatar: '',
    timezone: 'America/New_York',
    notifications: {
      habitReminders: true,
      aiInsights: true,
      streakAlerts: true,
      weeklyReports: true,
    },
    preferences: {
      theme: 'light',
      language: 'en',
      difficultMode: false,
    },
  });

  const userStats = {
    level: 3,
    totalPoints: 1250,
    habitsCreated: 12,
    longestStreak: 28,
    perfectDays: 15,
    joinDate: 'March 2024',
  };

  const achievements = [
    { name: 'First Steps', description: 'Created your first habit', icon: '👶', earned: true },
    { name: 'Streak Master', description: 'Maintained a 7-day streak', icon: '🔥', earned: true },
    { name: 'Early Bird', description: 'Completed morning habits 10 times', icon: '🌅', earned: true },
    { name: 'Consistency King', description: 'Perfect week completed', icon: '👑', earned: false },
    { name: 'Habit Scholar', description: 'Created 20 habits', icon: '📚', earned: false },
    { name: 'Zen Master', description: 'Meditated for 30 days straight', icon: '🧘', earned: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-0">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile & Settings</h1>
          <p className="text-gray-600">
            Manage your account and personalize your habit-building experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={profile.avatar} alt={profile.name} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                      <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                        <Crown className="w-3 h-3 mr-1" />
                        Level {userStats.level}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-2">{profile.email}</p>
                    <p className="text-sm text-gray-500">Member since {userStats.joinDate}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-orange-600" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Habit Reminders</p>
                    <p className="text-sm text-gray-600">Get notified about your scheduled habits</p>
                  </div>
                  <Switch
                    checked={profile.notifications.habitReminders}
                    onCheckedChange={(checked) => 
                      setProfile({
                        ...profile,
                        notifications: { ...profile.notifications, habitReminders: checked }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">AI Insights</p>
                    <p className="text-sm text-gray-600">Receive personalized recommendations</p>
                  </div>
                  <Switch
                    checked={profile.notifications.aiInsights}
                    onCheckedChange={(checked) => 
                      setProfile({
                        ...profile,
                        notifications: { ...profile.notifications, aiInsights: checked }
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Streak Alerts</p>
                    <p className="text-sm text-gray-600">Get warned when streaks are at risk</p>
                  </div>
                  <Switch
                    checked={profile.notifications.streakAlerts}
                    onCheckedChange={(checked) => 
                      setProfile({
                        ...profile,
                        notifications: { ...profile.notifications, streakAlerts: checked }
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Weekly Reports</p>
                    <p className="text-sm text-gray-600">Weekly progress summaries</p>
                  </div>
                  <Switch
                    checked={profile.notifications.weeklyReports}
                    onCheckedChange={(checked) => 
                      setProfile({
                        ...profile,
                        notifications: { ...profile.notifications, weeklyReports: checked }
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg text-center transition-all ${
                        achievement.earned
                          ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200'
                          : 'bg-gray-50 border border-gray-200 opacity-60'
                      }`}
                    >
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <h4 className="font-semibold text-gray-900 text-sm mb-1">
                        {achievement.name}
                      </h4>
                      <p className="text-xs text-gray-600">{achievement.description}</p>
                      {achievement.earned && (
                        <Badge className="mt-2 bg-yellow-500">Earned!</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* User Level */}
            <Card className="bg-gradient-to-br from-purple-500 to-blue-500 text-white border-0">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Level {userStats.level}</h3>
                <p className="text-purple-100 mb-4">{userStats.totalPoints} points</p>
                <div className="bg-white/20 rounded-full h-2 mb-2">
                  <div className="bg-white rounded-full h-2 w-3/4"></div>
                </div>
                <p className="text-xs text-purple-100">750 points to next level</p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Target className="w-5 h-5 text-green-600" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Habits Created</span>
                  <Badge variant="secondary">{userStats.habitsCreated}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Longest Streak</span>
                  <Badge variant="secondary">{userStats.longestStreak} days</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Perfect Days</span>
                  <Badge variant="secondary">{userStats.perfectDays}</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Premium Upgrade */}
            <Card className="bg-gradient-to-br from-orange-500 to-pink-500 text-white border-0">
              <CardContent className="p-6">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Upgrade to Premium</h3>
                  <p className="text-orange-100 text-sm mb-4">
                    Unlock unlimited habits, advanced analytics, and AI-powered insights.
                  </p>
                  <Button className="w-full bg-white text-orange-600 hover:bg-gray-100">
                    Upgrade Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button 
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Save Changes
          </Button>
          <Button variant="outline">
            Export Data
          </Button>
          <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}