import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { StickyNote, Plus, Trash2, Save } from 'lucide-react';
import { toast } from '../../hooks/use-toast';

const QuickNotes = () => {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  useEffect(() => {
    const savedNotes = localStorage.getItem('quickNotes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  const saveNotes = (newNotes) => {
    localStorage.setItem('quickNotes', JSON.stringify(newNotes));
    setNotes(newNotes);
  };

  const handleSave = () => {
    if (!currentNote.trim()) {
      toast({
        title: 'Empty note',
        description: 'Please write something before saving',
        variant: 'destructive'
      });
      return;
    }

    if (selectedNoteId) {
      // Update existing note
      const updatedNotes = notes.map(note =>
        note.id === selectedNoteId
          ? { ...note, content: currentNote, updatedAt: new Date().toISOString() }
          : note
      );
      saveNotes(updatedNotes);
      toast({
        title: 'Note updated',
        description: 'Your note has been saved successfully'
      });
    } else {
      // Create new note
      const newNote = {
        id: Date.now(),
        content: currentNote,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      saveNotes([newNote, ...notes]);
      toast({
        title: 'Note saved',
        description: 'Your note has been saved successfully'
      });
    }

    setCurrentNote('');
    setSelectedNoteId(null);
  };

  const handleDelete = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    saveNotes(updatedNotes);
    if (selectedNoteId === id) {
      setCurrentNote('');
      setSelectedNoteId(null);
    }
    toast({
      title: 'Note deleted',
      description: 'Your note has been removed'
    });
  };

  const handleNewNote = () => {
    setCurrentNote('');
    setSelectedNoteId(null);
  };

  const handleSelectNote = (note) => {
    setCurrentNote(note.content);
    setSelectedNoteId(note.id);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="h-full">
      <div className="text-center mb-6">
        <StickyNote className="h-12 w-12 md:h-16 md:w-16 mx-auto mb-3 text-amber-400" />
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Quick Notes</h3>
        <p className="text-sm md:text-base text-gray-400">Jot down your thoughts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100%-120px)]">
        {/* Note Editor */}
        <div className="lg:col-span-2 glass-card p-4 md:p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-base md:text-lg font-semibold text-white">
              {selectedNoteId ? 'Edit Note' : 'New Note'}
            </h4>
            <div className="flex gap-2">
              <Button
                onClick={handleNewNote}
                size="sm"
                variant="outline"
                className="glass-button-outline"
              >
                <Plus className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">New</span>
              </Button>
              <Button
                onClick={handleSave}
                size="sm"
                className="glass-button"
              >
                <Save className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Save</span>
              </Button>
            </div>
          </div>
          <Textarea
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
            placeholder="Start typing your note here..."
            className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-gray-500 resize-none focus:ring-2 focus:ring-purple-500 text-sm md:text-base"
          />
        </div>

        {/* Notes List */}
        <div className="glass-card p-4 rounded-2xl flex flex-col max-h-[400px] lg:max-h-none">
          <h4 className="text-base md:text-lg font-semibold text-white mb-4">
            Saved Notes ({notes.length})
          </h4>
          <div className="space-y-2 overflow-y-auto flex-1">
            {notes.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-8">
                No notes yet. Create your first note!
              </p>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className={`glass-card p-3 rounded-lg cursor-pointer hover:bg-white/10 transition-all group ${
                    selectedNoteId === note.id ? 'ring-2 ring-purple-500' : ''
                  }`}
                  onClick={() => handleSelectNote(note)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm text-white line-clamp-2 mb-1">
                        {note.content}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(note.updatedAt)}
                      </p>
                    </div>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      size="icon"
                      variant="ghost"
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickNotes;
