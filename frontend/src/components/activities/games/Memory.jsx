import React, { useState, useEffect } from 'react';
import { Button } from '../../ui/button';
import { RotateCcw } from 'lucide-react';

const EMOJIS = ['🎮', '🎨', '🎭', '🎪', '🎬', '🎸', '🎯', '🎲'];

const Memory = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initializeGame = () => {
    const shuffled = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (matched.length === EMOJIS.length * 2 && matched.length > 0) {
      setIsWon(true);
    }
  }, [matched]);

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = flipped;
      if (cards[first].emoji === cards[second].emoji) {
        setMatched(prev => [...prev, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="glass-card p-4 md:p-6 rounded-2xl max-w-2xl w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="text-white">
            <span className="text-lg md:text-xl font-bold">Moves: {moves}</span>
          </div>
          <Button onClick={initializeGame} className="glass-button" size="sm">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-2 md:gap-3 mb-4">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || matched.includes(index);
            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(index)}
                disabled={isFlipped}
                className={`aspect-square rounded-xl text-3xl md:text-4xl flex items-center justify-center transition-all duration-300 ${
                  isFlipped
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 rotate-0'
                    : 'bg-white/10 hover:bg-white/20 rotate-y-180'
                } ${matched.includes(index) ? 'opacity-50 scale-95' : ''}`}
              >
                {isFlipped ? card.emoji : '❓'}
              </button>
            );
          })}
        </div>

        {isWon && (
          <div className="text-center p-4 bg-green-500/20 rounded-xl border border-green-500/50">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">🎉 You Won!</h3>
            <p className="text-sm md:text-base text-gray-300">Completed in {moves} moves</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Memory;
