import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Play, Pause, RotateCcw, Wind } from 'lucide-react';
import { breathingExercises } from '../../mockData';

const BreathingExercise = () => {
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive || !selectedExercise) return;

    const pattern = selectedExercise.pattern[phase];
    if (pattern === 0) {
      // Skip this phase if it's 0
      setPhase((phase + 1) % 4);
      setCount(0);
      return;
    }

    if (count < pattern) {
      const timer = setTimeout(() => setCount(count + 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Move to next phase
      const nextPhase = (phase + 1) % 4;
      if (nextPhase === 0) {
        setCycles(cycles + 1);
      }
      setPhase(nextPhase);
      setCount(0);
    }
  }, [isActive, count, phase, selectedExercise, cycles]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase(0);
    setCount(0);
    setCycles(0);
  };

  const handleBack = () => {
    setSelectedExercise(null);
    handleReset();
  };

  if (selectedExercise) {
    const currentPattern = selectedExercise.pattern[phase];
    const currentLabel = selectedExercise.labels[phase];
    const progress = currentPattern > 0 ? (count / currentPattern) * 100 : 0;

    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="glass-card p-6 md:p-8 rounded-2xl max-w-lg w-full">
          <div className="text-center mb-6">
            <Button
              onClick={handleBack}
              variant="ghost"
              className="text-white hover:bg-white/10 mb-4"
              size="sm"
            >
              Back to Exercises
            </Button>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              {selectedExercise.name}
            </h3>
            <p className="text-sm md:text-base text-gray-400">{selectedExercise.description}</p>
          </div>

          {/* Breathing Circle */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-6">
            <svg className="transform -rotate-90 w-full h-full">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="4"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#breathGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
              <defs>
                <linearGradient id="breathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">
                {currentPattern - count}
              </div>
              <div className="text-base md:text-lg text-gray-300">{currentLabel}</div>
              <div className="text-xs md:text-sm text-gray-500 mt-2">Cycle {cycles + 1}</div>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <Button
              onClick={isActive ? handlePause : handleStart}
              className="glass-button px-6 py-3"
            >
              {isActive ? (
                <>
                  <Pause className="h-5 w-5 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Start
                </>
              )}
            </Button>
            <Button onClick={handleReset} variant="outline" className="glass-button-outline px-6 py-3">
              <RotateCcw className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Wind className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-3 text-cyan-400" />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Breathing Exercises</h3>
        <p className="text-sm md:text-base text-gray-400">Reduce stress and increase focus</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {breathingExercises.map((exercise) => (
          <button
            key={exercise.id}
            onClick={() => setSelectedExercise(exercise)}
            className="glass-card p-4 md:p-6 rounded-2xl hover:scale-105 transition-all duration-300 text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Wind className="h-6 w-6 md:h-7 md:w-7 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-base md:text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                  {exercise.name}
                </h4>
                <p className="text-xs md:text-sm text-gray-400">{exercise.description}</p>
                <div className="mt-2 text-xs text-cyan-400">
                  {exercise.duration}s per cycle
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BreathingExercise;
