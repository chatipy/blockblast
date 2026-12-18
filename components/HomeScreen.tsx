
import React, { useState } from 'react';
import { Screen } from '../types';
import { audioManager, SOUND_URLS } from '../utils/audio';
import { showBanner, removeBanner } from '../utils/admob';

interface HomeScreenProps {
  bestScore: number;
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ bestScore, onNavigate }) => {
  const [muted, setMuted] = useState(audioManager.isMuted());

  React.useEffect(() => {
    showBanner();
    return () => {
      removeBanner();
    };
  }, []);

  const handleNavigate = (screen: Screen) => {
    audioManager.play(SOUND_URLS.TAP);
    onNavigate(screen);
  };

  const toggleMute = () => {
    const newState = audioManager.toggleMute();
    setMuted(newState);
    if (!newState) audioManager.play(SOUND_URLS.TAP);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden nature-gradient pb-10 max-w-md mx-auto shadow-2xl">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-6 pt-12">
        <button 
          onClick={toggleMute}
          className="flex items-center justify-center size-10 rounded-full bg-white/80 backdrop-blur-md shadow-sm active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-2xl text-slate-600">
            {muted ? 'volume_off' : 'volume_up'}
          </span>
        </button>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-sm">
            <span className="material-symbols-outlined text-warning text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <span className="font-bold text-sm">2,450</span>
          </button>
        </div>
      </div>

      {/* Logo Section */}
      <div className="flex flex-col items-center justify-center px-4 py-8">
        <img
          src="/blockblast_logo.png"
          alt="Block Puzzle Blast"
          className="mb-3 size-24 rounded-2xl bg-white/70 p-2 shadow-lg border border-white/40 object-contain"
          draggable={false}
        />
        <h1 className="text-3xl font-bold tracking-tight text-center bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
          Block Puzzle Blast
        </h1>
        <p className="text-sm font-medium opacity-60 tracking-widest uppercase">Brain Challenge</p>
      </div>

      {/* High Score Card */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-4 bg-white/60 backdrop-blur-lg rounded-2xl p-5 border border-white/20 shadow-xl">
          <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-300 to-warning shadow-inner">
            <span className="material-symbols-outlined text-3xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-[#616f89] uppercase tracking-wider">Personal Best</p>
            <p className="text-2xl font-bold tracking-tight">{bestScore.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full">+5%</span>
          </div>
        </div>
      </div>

      {/* Play Area */}
      <div className="flex flex-col items-center justify-center flex-1 px-6 py-4">
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full transform group-hover:scale-110 transition-transform duration-500"></div>
          <button 
            onClick={() => handleNavigate(Screen.GAME)}
            className="animate-bounce-subtle relative flex flex-col items-center justify-center size-48 rounded-full bg-primary text-white shadow-[0_20px_50px_rgba(19,91,236,0.3)] border-b-8 border-primary/40 active:border-b-0 active:translate-y-1 transition-all"
          >
            <span className="material-symbols-outlined text-7xl mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            <span className="text-xl font-black tracking-widest uppercase">Play</span>
          </button>
        </div>
        <p className="mt-6 font-bold text-primary/80">Level 12</p>
      </div>

      {/* Daily Challenge Card */}
      <div className="px-6 mt-auto">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
              </div>
              <div>
                <p className="text-sm font-bold">Daily Challenge</p>
                <p className="text-xs text-[#616f89]">3/5 Puzzles Completed</p>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full">Continue</button>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full w-[60%]"></div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="grid grid-cols-2 gap-4 px-6 mt-6">
        <button className="flex items-center justify-center gap-2 py-4 bg-white/40 backdrop-blur-md rounded-xl border border-white/20 shadow-sm transition-all active:scale-95">
          <span className="material-symbols-outlined text-warning" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
          <span className="text-sm font-bold">Store</span>
        </button>
        <button 
          onClick={() => handleNavigate(Screen.LEADERBOARD)}
          className="flex items-center justify-center gap-2 py-4 bg-white/40 backdrop-blur-md rounded-xl border border-white/20 shadow-sm transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
          <span className="text-sm font-bold">Awards</span>
        </button>
      </div>

      {/* Ad Promotion */}
      <div className="mt-6 px-6 flex justify-center">
        <button className="flex items-center gap-2 text-[#616f89] text-xs font-medium bg-slate-200/50 px-4 py-2 rounded-full">
          <span className="material-symbols-outlined text-sm">block</span>
          Remove Ads
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
