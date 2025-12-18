import React, { useEffect, useRef } from 'react';

const VideoBackground = ({ theme, show }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && theme?.type === 'video') {
      videoRef.current.load();
    }
  }, [theme]);

  if (!show || !theme) return null;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {theme.type === 'video' ? (
        <>
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={theme.url} type="video/mp4" />
          </video>
          {/* Fallback gradient for video loading */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900" />
      )}
      
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
};

export default VideoBackground;
