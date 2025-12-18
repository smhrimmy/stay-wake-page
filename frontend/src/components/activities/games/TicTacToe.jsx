import React, { useState } from 'react';
import { Button } from '../../ui/button';
import { RotateCcw } from 'lucide-react';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;
    
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    
    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    }
    
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const isDraw = !winner && board.every(cell => cell !== null);

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="glass-card p-4 md:p-8 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="text-white">
            <span className="text-lg md:text-xl font-bold">
              {winner ? `Winner: ${winner}` : isDraw ? "It's a Draw!" : `Next: ${isXNext ? 'X' : 'O'}`}
            </span>
          </div>
          <Button onClick={resetGame} className="glass-button" size="sm">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className={`w-16 h-16 md:w-24 md:h-24 rounded-xl text-3xl md:text-5xl font-bold transition-all duration-200 ${
                cell === 'X' ? 'text-purple-400' : 'text-pink-400'
              } ${
                cell
                  ? 'bg-white/20'
                  : 'bg-white/5 hover:bg-white/10'
              } ${winner || isDraw ? 'cursor-not-allowed opacity-50' : 'hover:scale-105'}`}
              disabled={!!cell || !!winner || isDraw}
            >
              {cell}
            </button>
          ))}
        </div>

        {(winner || isDraw) && (
          <div className="text-center p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/50">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
              {winner ? `🎉 ${winner} Wins!` : '🤝 Draw!'}
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicTacToe;
