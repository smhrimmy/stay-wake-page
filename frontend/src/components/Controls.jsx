import React from 'react';
import {
  Eye,
  EyeOff,
  RefreshCw,
  Menu,
  Settings,
  BarChart3,
  Moon,
  Sun,
  Gamepad2
} from 'lucide-react';
import { Button } from './ui/button';

const Controls = ({
  showBackground,
  onToggleBackground,
  onRefresh,
  onOpenMenu,
  onOpenSettings,
  onOpenStats,
  onOpenActivities,
  theme,
  onToggleTheme
}) => {
  return (
    <>
      {/* Top-left controls */}
      <div className="fixed top-3 left-3 md:top-6 md:left-6 z-40 flex flex-col gap-2 md:gap-3">
        <Button
          onClick={onToggleBackground}
          className="glass-button w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <div className="flex flex-col items-center gap-0.5 md:gap-1">
            {showBackground ? (
              <EyeOff className="h-5 w-5 md:h-6 md:w-6 text-white" />
            ) : (
              <Eye className="h-5 w-5 md:h-6 md:w-6 text-white" />
            )}
            <span className="text-[10px] md:text-xs text-white font-medium">
              {showBackground ? 'Hide' : 'Show'}
            </span>
            <span className="text-[9px] md:text-xs text-white/70">BG</span>
          </div>
        </Button>

        <Button
          onClick={onOpenMenu}
          className="glass-button w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <div className="flex flex-col items-center gap-0.5 md:gap-1">
            <Menu className="h-5 w-5 md:h-6 md:w-6 text-white" />
            <span className="text-[10px] md:text-xs text-white font-medium">Menu</span>
          </div>
        </Button>
      </div>

      {/* Top-right controls */}
      <div className="fixed top-3 right-3 md:top-6 md:right-6 z-40 flex gap-2 md:gap-3">
        <Button
          onClick={onOpenStats}
          className="glass-button h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <BarChart3 className="h-4 w-4 md:h-5 md:w-5 text-white" />
        </Button>
        
        <Button
          onClick={onToggleTheme}
          className="glass-button h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 md:h-5 md:w-5 text-white" />
          ) : (
            <Moon className="h-4 w-4 md:h-5 md:w-5 text-white" />
          )}
        </Button>

        <Button
          onClick={onOpenSettings}
          className="glass-button h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <Settings className="h-4 w-4 md:h-5 md:w-5 text-white" />
        </Button>
      </div>

      {/* Bottom controls */}
      <div className="fixed bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col md:flex-row gap-2 md:gap-3">
        <Button
          onClick={onOpenActivities}
          className="glass-button h-10 md:h-12 px-4 md:px-6 rounded-lg md:rounded-xl hover:scale-105 transition-all duration-200"
        >
          <Gamepad2 className="h-4 w-4 md:h-5 md:w-5 text-white mr-2" />
          <span className="text-white font-medium text-sm md:text-base">Activities</span>
        </Button>
        <Button
          onClick={onRefresh}
          className="glass-button h-10 md:h-12 px-4 md:px-6 rounded-lg md:rounded-xl hover:scale-105 transition-all duration-200 hidden md:flex"
        >
          <RefreshCw className="h-4 w-4 md:h-5 md:w-5 text-white mr-2" />
          <span className="text-white font-medium text-sm md:text-base">Refresh</span>
        </Button>
      </div>
    </>
  );
};

export default Controls;
