import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Shuffle, Lightbulb } from 'lucide-react';
import { Button } from '../ui/button';
import { motivationalQuotes } from '../../mockData';

const QuotesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % motivationalQuotes.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const currentQuote = motivationalQuotes[currentIndex];

  const handlePrevious = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + motivationalQuotes.length) % motivationalQuotes.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % motivationalQuotes.length);
  };

  const handleRandom = () => {
    setIsAutoPlay(false);
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setCurrentIndex(randomIndex);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full px-4">
      <div className="glass-card p-6 md:p-12 rounded-2xl max-w-3xl w-full">
        <div className="text-center mb-8">
          <Lightbulb className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-4 text-yellow-400" />
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Daily Motivation</h3>
          <p className="text-sm md:text-base text-gray-400">Inspiration when you need it</p>
        </div>

        <div className="min-h-[200px] md:min-h-[250px] flex flex-col items-center justify-center mb-8">
          <div className="text-2xl md:text-4xl text-yellow-400 mb-6">“</div>
          <p className="text-lg md:text-2xl text-white text-center mb-6 px-4 leading-relaxed font-medium animate-fade-in">
            {currentQuote.text}
          </p>
          <p className="text-base md:text-lg text-purple-400 font-semibold">
            — {currentQuote.author}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Button
            onClick={handlePrevious}
            variant="outline"
            size="icon"
            className="glass-button-outline"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          <Button
            onClick={handleRandom}
            className="glass-button px-4 md:px-6"
          >
            <Shuffle className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Random</span>
          </Button>

          <Button
            onClick={handleNext}
            variant="outline"
            size="icon"
            className="glass-button-outline"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex justify-center gap-1 mt-6">
          {motivationalQuotes.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAutoPlay(false);
                setCurrentIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-purple-500 w-8'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuotesCarousel;
