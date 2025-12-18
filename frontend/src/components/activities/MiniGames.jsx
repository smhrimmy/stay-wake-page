import React, { useState } from 'react';
import { Button } from '../ui/button';
import Snake from './games/Snake';
import Memory from './games/Memory';
import TicTacToe from './games/TicTacToe';
import { Gamepad2 } from 'lucide-react';

const MiniGames = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  const games = [
    { id: 'snake', name: 'Snake', color: 'from-green-500 to-emerald-600', icon: '🐍' },
    { id: 'memory', name: 'Memory Cards', color: 'from-blue-500 to-cyan-600', icon: '🎴' },
    { id: 'tictactoe', name: 'Tic Tac Toe', color: 'from-purple-500 to-pink-600', icon: '⭕' }
  ];

  if (selectedGame) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">
            {games.find(g => g.id === selectedGame)?.name}
          </h3>
          <Button
            onClick={() => setSelectedGame(null)}
            variant="outline"
            className="glass-button-outline"
            size="sm"
          >
            Back to Games
          </Button>
        </div>
        <div className="flex-1 min-h-0">
          {selectedGame === 'snake' && <Snake />}
          {selectedGame === 'memory' && <Memory />}
          {selectedGame === 'tictactoe' && <TicTacToe />}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Gamepad2 className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-3 text-purple-400" />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Choose Your Game</h3>
        <p className="text-sm md:text-base text-gray-400">Quick games to pass the time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => setSelectedGame(game.id)}
            className="glass-card p-6 md:p-8 rounded-2xl hover:scale-105 transition-all duration-300 group cursor-pointer"
          >
            <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center text-3xl md:text-4xl group-hover:rotate-12 transition-transform duration-300`}>
              {game.icon}
            </div>
            <h4 className="text-lg md:text-xl font-bold text-white mb-2">{game.name}</h4>
            <p className="text-xs md:text-sm text-gray-400">Click to play</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MiniGames;
