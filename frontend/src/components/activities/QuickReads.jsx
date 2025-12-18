import React, { useState } from 'react';
import { BookOpen, Clock, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { quickReads } from '../../mockData';
import { ScrollArea } from '../ui/scroll-area';

const QuickReads = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  if (selectedArticle) {
    return (
      <div className="h-full flex flex-col">
        <Button
          onClick={() => setSelectedArticle(null)}
          variant="ghost"
          className="text-white hover:bg-white/10 mb-4 w-fit"
          size="sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <ScrollArea className="flex-1">
          <div className="glass-card p-6 md:p-8 rounded-2xl">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs md:text-sm font-medium mb-3">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center text-sm text-gray-400">
                <Clock className="h-4 w-4 mr-1" />
                {selectedArticle.readTime}
              </div>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-base md:text-lg text-gray-300 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </p>
            </div>
          </div>
        </ScrollArea>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <BookOpen className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-3 text-blue-400" />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Quick Reads</h3>
        <p className="text-sm md:text-base text-gray-400">Learn something new in minutes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickReads.map((article) => (
          <button
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="glass-card p-4 md:p-6 rounded-2xl hover:scale-105 transition-all duration-300 text-left group"
          >
            <div className="mb-3">
              <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium">
                {article.category}
              </span>
            </div>
            <h4 className="text-base md:text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
              {article.title}
            </h4>
            <div className="flex items-center text-xs md:text-sm text-gray-400">
              <Clock className="h-3 w-3 md:h-4 md:w-4 mr-1" />
              {article.readTime} read
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickReads;
