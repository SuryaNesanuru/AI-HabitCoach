'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Send, Bot, User, Sparkles, Lightbulb, Target, Calendar, TrendingUp } from 'lucide-react';
import Navigation from '@/components/layout/Navigation';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'suggestion' | 'insight' | 'reminder' | 'celebration';
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Welcome back! 🎉 I'm your AI habit coach. I've been analyzing your patterns and I'm excited to help you optimize your routine. What would you like to work on today?",
      sender: 'ai',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'celebration',
    },
    {
      id: 2,
      text: "I've been struggling to maintain my reading habit. I keep forgetting or finding excuses.",
      sender: 'user',
      timestamp: new Date(Date.now() - 4 * 60 * 1000),
    },
    {
      id: 3,
      text: "I understand that struggle! 📚 Looking at your data, I notice you have a 89% success rate with reading between 2-4 PM, but only 45% success in the evenings. Your brain seems most focused in the early afternoon. Would you like me to suggest a personalized reading schedule based on your energy patterns?",
      sender: 'ai',
      timestamp: new Date(Date.now() - 3 * 60 * 1000),
      type: 'insight',
    },
    {
      id: 4,
      text: "That's really insightful! Yes, please suggest a schedule. I didn't realize my timing made such a difference.",
      sender: 'user',
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
    },
    {
      id: 5,
      text: "Perfect! 🎯 Here's your optimized reading plan:\n\n• **2:30 PM**: Your peak focus time - aim for 20 pages\n• **Backup window**: 11 AM - 12 PM (78% success rate)\n• **Streak saver**: If you miss both, read just 5 pages before bed\n\nI'll send you a gentle nudge at 2:25 PM today. Also, I noticed you're more motivated after completing your meditation habit - would you like me to suggest reading right after meditation?",
      sender: 'ai',
      timestamp: new Date(Date.now() - 1 * 60 * 1000),
      type: 'suggestion',
    },
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    "How can I stay motivated?",
    "Suggest a new habit for me",
    "Why did I miss my habits yesterday?",
    "Create a morning routine",
  ];

  const handleSendMessage = (text?: string) => {
    const messageText = text || newMessage;
    if (messageText.trim()) {
      const userMessage: Message = {
        id: messages.length + 1,
        text: messageText,
        sender: 'user',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      setIsTyping(true);

      // Simulate AI response
      setTimeout(() => {
        const aiResponses = [
          "That's a great question! Based on your habit patterns, I'd recommend focusing on consistency over perfection. Your meditation streak of 7 days shows you can build lasting habits. Let's apply that same approach to your other goals.",
          "I've analyzed your data and found some interesting patterns! Your mood correlates strongly with habit success - you're 67% more successful when feeling positive. Would you like me to suggest some mood-boosting micro-habits?",
          "Looking at your recent performance, I think you're ready for a challenge! Your consistency has improved 40% this month. How about we add a small habit that complements your existing routine?",
          "Perfect timing for this question! I've been tracking your progress and noticed you perform best in the morning. Your 'golden hour' for new habits seems to be 7-8 AM when your willpower is strongest.",
        ];

        const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
        const aiMessage: Message = {
          id: messages.length + 2,
          text: randomResponse,
          sender: 'ai',
          timestamp: new Date(),
          type: 'insight',
        };
        
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const getMessageIcon = (type?: string) => {
    switch (type) {
      case 'suggestion':
        return <Target className="w-3 h-3" />;
      case 'insight':
        return <Lightbulb className="w-3 h-3" />;
      case 'reminder':
        return <Calendar className="w-3 h-3" />;
      case 'celebration':
        return <Sparkles className="w-3 h-3" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  const getMessageColor = (type?: string) => {
    switch (type) {
      case 'suggestion':
        return 'from-blue-500 to-blue-600';
      case 'insight':
        return 'from-purple-500 to-purple-600';
      case 'reminder':
        return 'from-orange-500 to-orange-600';
      case 'celebration':
        return 'from-green-500 to-green-600';
      default:
        return 'from-purple-500 to-blue-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-0">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bot className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Habit Coach</h1>
          <p className="text-gray-600">
            Your personal AI assistant for building and maintaining healthy habits.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm text-center">
            <CardContent className="p-4">
              <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-gray-900">78%</p>
              <p className="text-xs text-gray-600">Success Rate</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm text-center">
            <CardContent className="p-4">
              <Sparkles className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-gray-900">12</p>
              <p className="text-xs text-gray-600">Day Streak</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm text-center">
            <CardContent className="p-4">
              <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-lg font-bold text-gray-900">5/7</p>
              <p className="text-xs text-gray-600">Today's Habits</p>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl h-[500px] flex flex-col">
          <CardHeader className="flex-none border-b bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              AI Coach Chat
              <Badge variant="secondary" className="ml-auto bg-white/20 text-white">
                Online
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {message.sender === 'ai' && (
                      <div className={`w-10 h-10 bg-gradient-to-r ${getMessageColor(message.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                        {getMessageIcon(message.type)}
                        {!message.type && <Bot className="w-5 h-5 text-white" />}
                      </div>
                    )}
                    
                    <div
                      className={`max-w-[80%] p-4 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-br-sm'
                          : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {message.text}
                      </p>
                      <span className={`text-xs mt-2 block ${
                        message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    
                    {message.sender === 'user' && (
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-gray-100 p-4 rounded-lg rounded-bl-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            
            {/* Quick Questions */}
            <div className="p-4 border-t bg-gray-50/80">
              <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage(question)}
                    className="text-xs"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask your AI coach anything..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={() => handleSendMessage()}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  disabled={!newMessage.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Your AI coach uses your habit data to provide personalized insights! 🚀
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}