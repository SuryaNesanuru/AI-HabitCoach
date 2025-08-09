'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface CreateHabitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateHabit: (habit: any) => void;
}

const categories = [
  { value: 'wellness', label: 'Wellness', emoji: '🧘', color: 'purple' },
  { value: 'fitness', label: 'Fitness', emoji: '💪', color: 'green' },
  { value: 'learning', label: 'Learning', emoji: '📚', color: 'blue' },
  { value: 'productivity', label: 'Productivity', emoji: '⚡', color: 'orange' },
  { value: 'social', label: 'Social', emoji: '👥', color: 'pink' },
  { value: 'creativity', label: 'Creativity', emoji: '🎨', color: 'indigo' },
];

const frequencies = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

export default function CreateHabitDialog({ open, onOpenChange, onCreateHabit }: CreateHabitDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    frequency: 'daily',
    color: 'blue',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.category) {
      onCreateHabit(formData);
      setFormData({ name: '', category: '', frequency: 'daily', color: 'blue' });
    }
  };

  const selectedCategory = categories.find(cat => cat.value === formData.category);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Create New Habit
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Habit Name</Label>
            <Input
              id="name"
              placeholder="e.g., Read for 30 minutes"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="text-base"
            />
          </div>

          <div className="space-y-3">
            <Label>Category</Label>
            <RadioGroup
              value={formData.category}
              onValueChange={(value) => {
                const category = categories.find(cat => cat.value === value);
                setFormData({ 
                  ...formData, 
                  category: value, 
                  color: category?.color || 'blue' 
                });
              }}
              className="grid grid-cols-2 gap-3"
            >
              {categories.map((category) => (
                <div key={category.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={category.value} id={category.value} />
                  <Label
                    htmlFor={category.value}
                    className="flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <span className="text-lg">{category.emoji}</span>
                    {category.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select
              value={formData.frequency}
              onValueChange={(value) => setFormData({ ...formData, frequency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {frequencies.map((freq) => (
                  <SelectItem key={freq.value} value={freq.value}>
                    {freq.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              disabled={!formData.name || !formData.category}
            >
              Create Habit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}