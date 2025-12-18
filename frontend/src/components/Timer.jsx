import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer as TimerIcon } from 'lucide-react';
import { Button } from './ui/button';

const Timer = ({ mode, onComplete }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentMode, setCurrentMode] = useState(mode || 'stopwatch');
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  const progress = currentMode === 'pomodoro' ? (time / (25 * 60)) * 100 : 0;

  return (
    <div className="timer-container flex flex-col items-center justify-center gap-4 md:gap-6 px-4">
      {/* Circular Progress Timer */}
      <div className="relative">
        <svg className="transform -rotate-90" width="200" height="200" viewBox="0 0 280 280" className="md:w-[280px] md:h-[280px] w-[200px] h-[200px]">
          {/* Background circle */}
          <circle
            cx="140"
            cy="140"
            r="130"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="140"
            cy="140"
            r="130"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 130}`}
            strokeDashoffset={`${2 * Math.PI * 130 * (1 - (time % 60) / 60)}`}
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Time display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl md:text-5xl font-bold text-white mb-1 md:mb-2 timer-glow">
            {formatTime(time)}
          </div>
          <div className="text-xs md:text-sm text-gray-300 uppercase tracking-wider">
            {isRunning ? 'In Progress' : 'Paused'}
          </div>
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex gap-3 md:gap-4">
        <Button
          onClick={handleStartStop}
          size="lg"
          className="glass-button px-6 py-4 md:px-8 md:py-6 text-base md:text-lg hover:scale-105 transition-transform duration-200"
        >
          {isRunning ? (
            <>
              <Pause className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              <span className="hidden sm:inline">Pause</span>
            </>
          ) : (
            <>
              <Play className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              <span className="hidden sm:inline">Start</span>
            </>
          )}
        </Button>
        <Button
          onClick={handleReset}
          size="lg"
          variant="outline"
          className="glass-button-outline px-6 py-4 md:px-8 md:py-6 text-base md:text-lg hover:scale-105 transition-transform duration-200"
        >
          <RotateCcw className="mr-2 h-4 w-4 md:h-5 md:w-5" />
          <span className="hidden sm:inline">Reset</span>
        </Button>
      </div>
    </div>
  );
};

export default Timer;
