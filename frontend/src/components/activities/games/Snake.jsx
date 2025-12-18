import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '../../ui/button';
import { RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 15;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 7, y: 7 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };

const Snake = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 10, y: 10 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const directionRef = useRef(direction);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPlaying(false);
    generateFood();
  };

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isPlaying || gameOver) return;
      
      const key = e.key;
      const currentDir = directionRef.current;
      
      if (key === 'ArrowUp' && currentDir.y === 0) {
        setDirection({ x: 0, y: -1 });
      } else if (key === 'ArrowDown' && currentDir.y === 0) {
        setDirection({ x: 0, y: 1 });
      } else if (key === 'ArrowLeft' && currentDir.x === 0) {
        setDirection({ x: -1, y: 0 });
      } else if (key === 'ArrowRight' && currentDir.x === 0) {
        setDirection({ x: 1, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, gameOver]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        // Check wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(prev => prev + 10);
          generateFood();
          return newSnake;
        }

        newSnake.pop();
        return newSnake;
      });
    }, 150);

    return () => clearInterval(gameLoop);
  }, [isPlaying, gameOver, food, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="glass-card p-4 md:p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="text-white">
            <span className="text-lg md:text-xl font-bold">Score: {score}</span>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={gameOver}
              className="glass-button"
              size="sm"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button onClick={resetGame} className="glass-button" size="sm">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div 
          className="relative bg-black/30 rounded-lg"
          style={{ 
            width: GRID_SIZE * CELL_SIZE, 
            height: GRID_SIZE * CELL_SIZE,
            border: '2px solid rgba(255,255,255,0.1)'
          }}
        >
          {/* Snake */}
          {snake.map((segment, index) => (
            <div
              key={index}
              className="absolute bg-gradient-to-br from-green-400 to-emerald-500 rounded-sm"
              style={{
                width: CELL_SIZE - 2,
                height: CELL_SIZE - 2,
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
                opacity: index === 0 ? 1 : 0.8
              }}
            />
          ))}

          {/* Food */}
          <div
            className="absolute bg-gradient-to-br from-red-400 to-pink-500 rounded-full animate-pulse"
            style={{
              width: CELL_SIZE - 4,
              height: CELL_SIZE - 4,
              left: food.x * CELL_SIZE + 2,
              top: food.y * CELL_SIZE + 2
            }}
          />

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-lg">
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Game Over!</h3>
                <p className="text-lg text-gray-300 mb-4">Score: {score}</p>
                <Button onClick={resetGame} className="glass-button">
                  Play Again
                </Button>
              </div>
            </div>
          )}
        </div>

        <p className="text-xs md:text-sm text-gray-400 text-center mt-4">
          Use arrow keys to control the snake
        </p>
      </div>
    </div>
  );
};

export default Snake;
