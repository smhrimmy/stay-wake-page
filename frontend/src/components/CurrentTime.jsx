import React, { useState, useEffect } from 'react';

const CurrentTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 text-center">
      <div className="text-white text-2xl font-semibold mb-1 time-glow">
        {formatTime(currentTime)}
      </div>
      <div className="text-white/60 text-sm">
        {formatDate(currentTime)}
      </div>
    </div>
  );
};

export default CurrentTime;
