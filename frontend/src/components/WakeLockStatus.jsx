import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from '../hooks/use-toast';

const WakeLockStatus = () => {
  const [wakeLock, setWakeLock] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('wakeLock' in navigator);
  }, []);

  const requestWakeLock = async () => {
    if (!isSupported) {
      toast({
        title: 'Not Supported',
        description: 'Wake Lock API is not supported in your browser',
        variant: 'destructive'
      });
      return;
    }

    try {
      const lock = await navigator.wakeLock.request('screen');
      setWakeLock(lock);
      setIsActive(true);
      
      toast({
        title: 'Wake Lock Activated',
        description: 'Your screen will stay awake',
      });

      lock.addEventListener('release', () => {
        setIsActive(false);
      });
    } catch (err) {
      toast({
        title: 'Failed to activate',
        description: err.message,
        variant: 'destructive'
      });
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLock) {
      await wakeLock.release();
      setWakeLock(null);
      setIsActive(false);
      
      toast({
        title: 'Wake Lock Released',
        description: 'Screen can sleep normally',
      });
    }
  };

  const toggleWakeLock = () => {
    if (isActive) {
      releaseWakeLock();
    } else {
      requestWakeLock();
    }
  };

  if (!isSupported) {
    return (
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-16 z-30">
        <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-yellow-400" />
          <span className="text-sm text-white/70">Wake Lock not supported</span>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-12 md:-translate-y-16 z-30 px-4">
      <Button
        onClick={toggleWakeLock}
        className={`glass-button px-4 py-2 md:px-6 md:py-3 rounded-full hover:scale-105 transition-all duration-200 text-sm md:text-base ${
          isActive ? 'ring-2 ring-green-500' : ''
        }`}
      >
        {isActive ? (
          <>
            <Eye className="h-4 w-4 md:h-5 md:w-5 text-green-400 mr-2" />
            <span className="text-white font-medium">Screen Awake</span>
          </>
        ) : (
          <>
            <EyeOff className="h-4 w-4 md:h-5 md:w-5 text-white/70 mr-2" />
            <span className="text-white/70 font-medium hidden sm:inline">Activate Wake Lock</span>
            <span className="text-white/70 font-medium sm:hidden">Wake Lock</span>
          </>
        )}
      </Button>
      {isActive && (
        <div className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-xs text-green-400 animate-pulse">Active</span>
        </div>
      )}
    </div>
  );
};

export default WakeLockStatus;
