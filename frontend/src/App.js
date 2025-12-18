import React, { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import VideoBackground from '@/components/VideoBackground';
import Timer from '@/components/Timer';
import Controls from '@/components/Controls';
import BackgroundSelector from '@/components/BackgroundSelector';
import CurrentTime from '@/components/CurrentTime';
import WakeLockStatus from '@/components/WakeLockStatus';
import StatsPanel from '@/components/StatsPanel';
import SettingsPanel from '@/components/SettingsPanel';
import ActivitiesHub from '@/components/ActivitiesHub';
import { backgroundThemes } from '@/mockData';
import '@/styles/animations.css';

function App() {
  const [showBackground, setShowBackground] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isActivitiesOpen, setIsActivitiesOpen] = useState(false);
  const [currentBackground, setCurrentBackground] = useState(backgroundThemes[0]);
  const [theme, setTheme] = useState('dark');
  const [settings, setSettings] = useState({
    volume: 50,
    ambientSound: null,
    notifications: true
  });

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedBackground = localStorage.getItem('selectedBackground');
    const savedTheme = localStorage.getItem('theme');
    const savedSettings = localStorage.getItem('settings');

    if (savedBackground) {
      const bg = backgroundThemes.find(t => t.id === savedBackground);
      if (bg) setCurrentBackground(bg);
    }
    if (savedTheme) setTheme(savedTheme);
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  const handleBackgroundSelect = (theme) => {
    setCurrentBackground(theme);
    localStorage.setItem('selectedBackground', theme.id);
    setIsMenuOpen(false);
  };

  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('settings', JSON.stringify(newSettings));
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className={`app-container ${theme}`}>
      {/* Video Background */}
      <VideoBackground theme={currentBackground} show={showBackground} />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center">
        {/* Timer */}
        <Timer mode="stopwatch" />
        
        {/* Wake Lock Status */}
        <WakeLockStatus />
        
        {/* Current Time */}
        <CurrentTime />
      </div>

      {/* Controls */}
      <Controls
        showBackground={showBackground}
        onToggleBackground={() => setShowBackground(!showBackground)}
        onRefresh={handleRefresh}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenStats={() => setIsStatsOpen(true)}
        onOpenActivities={() => setIsActivitiesOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Background Selector */}
      <BackgroundSelector
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelect={handleBackgroundSelect}
        currentBackground={currentBackground}
      />

      {/* Stats Panel */}
      <StatsPanel
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
      />

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
      />

      {/* Activities Hub */}
      <ActivitiesHub
        isOpen={isActivitiesOpen}
        onClose={() => setIsActivitiesOpen(false)}
      />

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}

export default App;
