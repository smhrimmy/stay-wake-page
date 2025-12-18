import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Brain, RotateCcw, Trophy } from 'lucide-react';
import { triviaQuestions } from '../../mockData';

const TriviaGame = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const shuffled = [...triviaQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setGameOver(false);
  };

  const handleAnswer = (optionIndex) => {
    if (isAnswered) return;

    setSelectedAnswer(optionIndex);
    setIsAnswered(true);

    if (optionIndex === shuffledQuestions[currentQuestion].correct) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setGameOver(true);
    }
  };

  if (shuffledQuestions.length === 0) {
    return <div className="text-white text-center">Loading...</div>;
  }

  if (gameOver) {
    const percentage = (score / (shuffledQuestions.length * 10)) * 100;
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="glass-card p-6 md:p-12 rounded-2xl max-w-lg w-full text-center">
          <Trophy className="h-16 w-16 md:h-24 md:w-24 mx-auto mb-6 text-yellow-400" />
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">Game Over!</h3>
          <div className="mb-6">
            <div className="text-4xl md:text-6xl font-bold text-purple-400 mb-2">
              {score} / {shuffledQuestions.length * 10}
            </div>
            <p className="text-base md:text-lg text-gray-300">
              You got {Math.round(percentage)}% correct!
            </p>
          </div>
          <div className="space-y-2 text-sm md:text-base text-gray-400 mb-6">
            <p>Correct answers: {score / 10} / {shuffledQuestions.length}</p>
          </div>
          <Button onClick={startNewGame} className="glass-button px-8 py-3">
            <RotateCcw className="h-5 w-5 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    );
  }

  const question = shuffledQuestions[currentQuestion];

  return (
    <div className="flex flex-col items-center justify-center h-full px-2">
      <div className="glass-card p-4 md:p-8 rounded-2xl max-w-2xl w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 md:h-8 md:w-8 text-pink-400" />
            <span className="text-base md:text-lg font-semibold text-white">
              Question {currentQuestion + 1}/{shuffledQuestions.length}
            </span>
          </div>
          <div className="text-base md:text-lg font-bold text-purple-400">
            Score: {score}
          </div>
        </div>

        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-xs md:text-sm font-medium mb-4">
            {question.category}
          </span>
          <h3 className="text-lg md:text-2xl font-bold text-white">
            {question.question}
          </h3>
        </div>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correct;
            const isSelected = selectedAnswer === index;
            
            let buttonClass = 'glass-card p-3 md:p-4 rounded-xl text-left text-sm md:text-base text-white hover:bg-white/10 transition-all duration-200';
            
            if (isAnswered) {
              if (isCorrect) {
                buttonClass += ' bg-green-500/20 border-2 border-green-500';
              } else if (isSelected) {
                buttonClass += ' bg-red-500/20 border-2 border-red-500';
              }
            } else if (isSelected) {
              buttonClass += ' bg-purple-500/20 border-2 border-purple-500';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={buttonClass}
              >
                <div className="flex items-center">
                  <span className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-white/10 flex items-center justify-center mr-3 font-bold text-sm md:text-base">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                  {isAnswered && isCorrect && (
                    <span className="text-green-400 text-xl">✓</span>
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <span className="text-red-400 text-xl">✗</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <Button
            onClick={handleNext}
            className="glass-button w-full py-3 text-base md:text-lg"
          >
            {currentQuestion < shuffledQuestions.length - 1 ? 'Next Question' : 'Finish Game'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default TriviaGame;
