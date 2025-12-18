import React from 'react';
import {
  Eye,
  EyeOff,
  RefreshCw,
  Menu,
  Settings,
  BarChart3,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from './ui/button';

const Controls = ({
  showBackground,
  onToggleBackground,
  onRefresh,
  onOpenMenu,
  onOpenSettings,
  onOpenStats,
  theme,
  onToggleTheme
}) => {
  return (
    <>
      {/* Top-left controls */}
      <div className="fixed top-6 left-6 z-40 flex flex-col gap-3">
        <Button
          onClick={onToggleBackground}
          className="glass-button w-20 h-20 rounded-2xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <div className="flex flex-col items-center gap-1">
            {showBackground ? (
              <EyeOff className="h-6 w-6 text-white" />
            ) : (
              <Eye className="h-6 w-6 text-white" />
            )}
            <span className="text-xs text-white font-medium">
              {showBackground ? 'Hide' : 'Show'}
            </span>
            <span className="text-xs text-white/70">BG</span>
          </div>
        </Button>

        <Button
          onClick={onOpenMenu}
          className="glass-button w-20 h-20 rounded-2xl hover:scale-105 transition-all duration-200"
          size="icon"
        >
          <div className="flex flex-col items-center gap-1">
            <Menu className="h-6 w-6 text-white" />
            <span className="text-xs text-white font-medium">Menu</span>
          </div>
        </Button>
      </div>

      {/* Top-right controls */}
      <div className="fixed top-6 right-6 z-40 flex gap-3">
        <Button
          onClick={onOpenStats}
          className="glass-button h-12 px-4 rounded-xl hover:scale-105 transition-all duration-200"
        >
          <BarChart3 className="h-5 w-5 text-white" />
        </Button>
        
        <Button
          onClick={onToggleTheme}
          className="glass-button h-12 px-4 rounded-xl hover:scale-105 transition-all duration-200"
        >
          {theme === 'dark' ? (
            <Sun className="h-5 w-5 text-white" />
          ) : (
            <Moon className="h-5 w-5 text-white" />
          )}
        </Button>

        <Button
          onClick={onOpenSettings}
          className="glass-button h-12 px-4 rounded-xl hover:scale-105 transition-all duration-200"
        >
          <Settings className="h-5 w-5 text-white" />
        </Button>
      </div>

      {/* Bottom controls */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        <Button
          onClick={onRefresh}
          className="glass-button h-12 px-6 rounded-xl hover:scale-105 transition-all duration-200"
        >
          <RefreshCw className="h-5 w-5 text-white mr-2" />
          <span className="text-white font-medium">Refresh</span>
        </Button>
      </div>
    </>
  );
};

export default Controls;
