import React from 'react';
import { X, Clock, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { Button } from './ui/button';
import { mockStats } from '../mockData';

const StatsPanel = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const totalTime = mockStats.reduce((sum, day) => sum + day.totalTime, 0);
  const totalSessions = mockStats.reduce((sum, day) => sum + day.sessions, 0);
  const avgSessionTime = totalTime / totalSessions;

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel w-full max-w-2xl mx-4 p-6 rounded-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            Focus Statistics
          </h2>
          <Button
            onClick={onClose}
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-purple-400" />
              <span className="text-sm text-gray-300">Total Time</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {formatTime(totalTime)}
            </div>
          </div>

          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-5 w-5 text-pink-400" />
              <span className="text-sm text-gray-300">Sessions</span>
            </div>
            <div className="text-2xl font-bold text-white">{totalSessions}</div>
          </div>

          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-gray-300">Avg Session</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {formatTime(avgSessionTime)}
            </div>
          </div>
        </div>

        {/* Daily breakdown */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white mb-3">Last 7 Days</h3>
          {mockStats.map((day) => {
            const percentage = (day.totalTime / totalTime) * 100;
            return (
              <div key={day.date} className="glass-card p-3 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-300">{day.date}</span>
                  <span className="text-sm font-medium text-white">
                    {formatTime(day.totalTime)} • {day.sessions} sessions
                  </span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
