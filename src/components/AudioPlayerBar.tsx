import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Disc3, Radio, Music2 } from 'lucide-react';
import { AUDIO_TRACKS } from '../data/mockData';
import { synthPlayer } from '../utils/audioSynth';

export const AudioPlayerBar: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [bars, setBars] = useState<number[]>([30, 45, 20, 60, 80, 40, 70, 50]);
  const [minimized, setMinimized] = useState(false);

  const activeTrack = AUDIO_TRACKS[currentTrackIndex];

  useEffect(() => {
    synthPlayer.setOnBeat((_, freq) => {
      setBars(freq);
    });
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      synthPlayer.stop();
      setIsPlaying(false);
    } else {
      synthPlayer.playTrack(activeTrack.audioFrequencyType);
      setIsPlaying(true);
    }
  };

  const handleTrackChange = (index: number) => {
    setCurrentTrackIndex(index);
    if (isPlaying) {
      synthPlayer.playTrack(AUDIO_TRACKS[index].audioFrequencyType);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    synthPlayer.setVolume(val);
  };

  const handleToggleMute = () => {
    const muted = synthPlayer.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40">
      <div className="glass-panel p-3.5 rounded-2xl border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Top bar glow line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#ff0055]" />

        <div className="flex items-center justify-between gap-3">
          {/* Track Info & Vinyl Icon */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              onClick={handleTogglePlay}
              className={`relative p-2.5 rounded-xl transition-all duration-300 flex-shrink-0 ${
                isPlaying
                  ? 'bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black shadow-[0_0_20px_rgba(0,240,255,0.5)]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
              title={isPlaying ? 'Pause Mix' : 'Play Live Synthesizer Preview'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider">
                  <Radio className="w-2.5 h-2.5 animate-pulse" /> Live Sample
                </span>
                <span className="text-[10px] font-mono text-gray-400">{activeTrack.duration}</span>
              </div>
              <h4 className="text-xs font-bold text-white truncate mt-0.5">{activeTrack.title}</h4>
              <p className="text-[10px] text-gray-400 font-medium truncate">{activeTrack.genre} • {activeTrack.bpm} BPM</p>
            </div>
          </div>

          {/* Live Beat Frequency Bars */}
          <div className="hidden sm:flex items-end gap-1 h-6 px-2 border-x border-white/10">
            {bars.map((height, idx) => (
              <div
                key={idx}
                className="w-1 bg-gradient-to-t from-[#00f0ff] to-[#a855f7] rounded-t-full transition-all duration-75"
                style={{ height: `${isPlaying ? Math.max(15, height) : 15}%` }}
              />
            ))}
          </div>

          {/* Volume & Mute Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleMute}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#ff0055]" /> : <Volume2 className="w-4 h-4 text-[#00f0ff]" />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00f0ff] hidden xs:block"
            />
          </div>
        </div>

        {/* Track Selection Pills */}
        <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest whitespace-nowrap mr-1">
            Tracks:
          </span>
          {AUDIO_TRACKS.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => handleTrackChange(idx)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold whitespace-nowrap transition-all duration-200 ${
                currentTrackIndex === idx
                  ? 'bg-[#00f0ff]/20 border border-[#00f0ff]/60 text-[#00f0ff]'
                  : 'bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {t.genre.split('/')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
