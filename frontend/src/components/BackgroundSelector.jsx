import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { backgroundThemes } from '../mockData';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

const BackgroundSelector = ({ isOpen, onClose, onSelect, currentBackground }) => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(backgroundThemes.length / itemsPerPage);

  const currentThemes = backgroundThemes.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage
  );

  if (!isOpen) return null;

  return (
    <div className="fixed left-0 top-0 bottom-0 z-50 w-80 bg-black/40 backdrop-blur-xl border-r border-white/10 animate-slide-in-left">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Backgrounds</h2>
          <Button
            onClick={onClose}
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Background grid */}
        <ScrollArea className="flex-1 p-4">
          <div className="grid grid-cols-2 gap-3">
            {currentThemes.map((theme) => (
              <div
                key={theme.id}
                onClick={() => onSelect(theme)}
                className={`relative cursor-pointer rounded-lg overflow-hidden group transition-all duration-300 hover:scale-105 ${
                  currentBackground?.id === theme.id
                    ? 'ring-2 ring-purple-500'
                    : ''
                }`}
              >
                <div className="aspect-video relative">
                  <img
                    src={theme.thumbnail}
                    alt={theme.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {theme.name}
                  </div>
                  {currentBackground?.id === theme.id && (
                    <div className="absolute top-2 right-2 w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-white/10">
            <Button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              size="sm"
              variant="ghost"
              className="text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-white">
              {page + 1} / {totalPages}
            </span>
            <Button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              size="sm"
              variant="ghost"
              className="text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BackgroundSelector;
