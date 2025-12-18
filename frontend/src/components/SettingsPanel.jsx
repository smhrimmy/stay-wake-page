import React, { useState } from 'react';
import { X, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { ambientSounds } from '../mockData';

const SettingsPanel = ({ isOpen, onClose, settings, onSettingsChange }) => {
  const [volume, setVolume] = useState(settings?.volume || 50);
  const [selectedSound, setSelectedSound] = useState(settings?.ambientSound || null);

  if (!isOpen) return null;

  const handleVolumeChange = (value) => {
    setVolume(value[0]);
    onSettingsChange({ ...settings, volume: value[0] });
  };

  const handleSoundSelect = (soundId) => {
    setSelectedSound(soundId === selectedSound ? null : soundId);
    onSettingsChange({ ...settings, ambientSound: soundId });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel w-full max-w-lg mx-4 p-6 rounded-2xl animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <Button
            onClick={onClose}
            size="icon"
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Settings sections */}
        <div className="space-y-6">
          {/* Ambient Sounds */}
          <div>
            <Label className="text-white mb-3 block text-lg font-semibold">
              Ambient Sounds
            </Label>
            <div className="grid grid-cols-3 gap-3">
              {ambientSounds.map((sound) => (
                <button
                  key={sound.id}
                  onClick={() => handleSoundSelect(sound.id)}
                  className={`glass-card p-4 rounded-xl hover:scale-105 transition-all duration-200 ${
                    selectedSound === sound.id
                      ? 'ring-2 ring-purple-500 bg-purple-500/20'
                      : ''
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{sound.icon === 'CloudRain' ? '🌧️' : sound.icon === 'Waves' ? '🌊' : sound.icon === 'Trees' ? '🌲' : sound.icon === 'Flame' ? '🔥' : sound.icon === 'Coffee' ? '☕' : '📡'}</div>
                    <div className="text-xs text-white font-medium">
                      {sound.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Volume Control */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-white text-lg font-semibold">
                Volume
              </Label>
              <span className="text-white/70 text-sm">{volume}%</span>
            </div>
            <div className="flex items-center gap-3">
              <VolumeX className="h-5 w-5 text-white/50" />
              <Slider
                value={[volume]}
                onValueChange={handleVolumeChange}
                max={100}
                step={1}
                className="flex-1"
              />
              <Volume2 className="h-5 w-5 text-white" />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="space-y-4">
            <Label className="text-white block text-lg font-semibold">
              Notifications
            </Label>
            <div className="glass-card p-4 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Session Complete</div>
                  <div className="text-white/60 text-sm">Notify when timer ends</div>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Break Reminders</div>
                  <div className="text-white/60 text-sm">Remind to take breaks</div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
