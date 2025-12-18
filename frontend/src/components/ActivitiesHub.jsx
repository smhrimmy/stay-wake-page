import React, { useState } from 'react';
import { X, Gamepad2, BookOpen, Wind, Lightbulb, StickyNote, Brain } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import MiniGames from './activities/MiniGames';
import QuickReads from './activities/QuickReads';
import BreathingExercise from './activities/BreathingExercise';
import QuotesCarousel from './activities/QuotesCarousel';
import QuickNotes from './activities/QuickNotes';
import TriviaGame from './activities/TriviaGame';

const ActivitiesHub = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('games');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-2 md:p-4">
      <div className="glass-panel w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl animate-scale-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Gamepad2 className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white">Activities Hub</h2>
              <p className="text-xs md:text-sm text-gray-400">Take a break and recharge</p>
            </div>
          </div>
          <Button
            onClick={onClose}
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Tabs Content */}
        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="grid grid-cols-3 md:grid-cols-6 w-full bg-transparent border-b border-white/10 rounded-none h-auto">
              <TabsTrigger 
                value="games" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <Gamepad2 className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Games</span>
              </TabsTrigger>
              <TabsTrigger 
                value="reads" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <BookOpen className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Reads</span>
              </TabsTrigger>
              <TabsTrigger 
                value="breathe" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <Wind className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Breathe</span>
              </TabsTrigger>
              <TabsTrigger 
                value="quotes" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <Lightbulb className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Quotes</span>
              </TabsTrigger>
              <TabsTrigger 
                value="notes" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <StickyNote className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Notes</span>
              </TabsTrigger>
              <TabsTrigger 
                value="trivia" 
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/60 py-3 md:py-4 text-xs md:text-sm"
              >
                <Brain className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Trivia</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-auto p-4 md:p-6">
              <TabsContent value="games" className="mt-0 h-full">
                <MiniGames />
              </TabsContent>
              <TabsContent value="reads" className="mt-0 h-full">
                <QuickReads />
              </TabsContent>
              <TabsContent value="breathe" className="mt-0 h-full">
                <BreathingExercise />
              </TabsContent>
              <TabsContent value="quotes" className="mt-0 h-full">
                <QuotesCarousel />
              </TabsContent>
              <TabsContent value="notes" className="mt-0 h-full">
                <QuickNotes />
              </TabsContent>
              <TabsContent value="trivia" className="mt-0 h-full">
                <TriviaGame />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesHub;
