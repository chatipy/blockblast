
import React, { useState } from 'react';
import { Player } from '../types';
import { LEADERBOARD_DATA } from '../constants';
import { audioManager, SOUND_URLS } from '../utils/audio';

interface LeaderboardScreenProps {
  onBack: () => void;
}

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ onBack }) => {
  const [tab, setTab] = useState<'world' | 'friends'>('world');

  const top3 = LEADERBOARD_DATA.slice(0, 3);
  const remaining = LEADERBOARD_DATA.slice(3);

  const handleBack = () => {
    audioManager.play(SOUND_URLS.TAP);
    onBack();
  };

  const switchTab = (newTab: 'world' | 'friends') => {
    audioManager.play(SOUND_URLS.TAP, 0.3);
    setTab(newTab);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white max-w-md mx-auto shadow-2xl overflow-hidden pb-20">
      {/* App Bar */}
      <div className="flex items-center justify-between p-6 pt-12">
        <button onClick={handleBack} className="flex items-center justify-center size-10 rounded-full text-slate-800 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-3xl">chevron_left</span>
        </button>
        <h2 className="text-xl font-extrabold text-slate-800">Leaderboard</h2>
        <div className="size-10"></div>
      </div>

      {/* Toggle */}
      <div className="px-6 mb-8">
        <div className="flex p-1 bg-slate-100 rounded-2xl">
          <button 
            onClick={() => switchTab('world')}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${tab === 'world' ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}
          >
            World
          </button>
          <button 
            onClick={() => switchTab('friends')}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${tab === 'friends' ? 'bg-white shadow-sm text-primary' : 'text-slate-400'}`}
          >
            Friends
          </button>
        </div>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 px-6 mb-12 relative pt-10">
        {/* Runner up - Left */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div className="size-20 rounded-full border-4 border-slate-100 overflow-hidden shadow-lg">
              <img src={top3[1].avatar} alt="" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-200 text-slate-600 px-3 py-0.5 rounded-full text-xs font-black shadow-md">#2</div>
          </div>
          <p className="text-sm font-bold text-slate-800">{top3[1].name}</p>
          <p className="text-xs font-bold text-primary">{top3[1].score.toLocaleString()}</p>
        </div>

        {/* Winner - Center */}
        <div className="flex flex-col items-center relative -top-6">
          <div className="relative mb-2">
             {/* Crown */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
               <div className="w-8 h-4 bg-amber-400 rounded-t-lg clip-path-crown"></div>
            </div>
            <div className="size-28 rounded-full border-4 border-amber-400 overflow-hidden shadow-2xl scale-110">
              <img src={top3[0].avatar} alt="" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-400 text-white px-4 py-1 rounded-full text-sm font-black shadow-lg">#1</div>
          </div>
          <p className="text-lg font-black text-slate-800 mt-2">{top3[0].name}</p>
          <p className="text-sm font-bold text-primary">{top3[0].score.toLocaleString()}</p>
        </div>

        {/* Third - Right */}
        <div className="flex flex-col items-center">
          <div className="relative mb-2">
            <div className="size-20 rounded-full border-4 border-amber-100 overflow-hidden shadow-lg">
              <img src={top3[2].avatar} alt="" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-600/20 text-amber-700 px-3 py-0.5 rounded-full text-xs font-black shadow-md">#3</div>
          </div>
          <p className="text-sm font-bold text-slate-800">{top3[2].name}</p>
          <p className="text-xs font-bold text-primary">{top3[2].score.toLocaleString()}</p>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4">
        {remaining.map((player) => (
          <div key={player.id} className="flex items-center gap-4 py-4 border-b border-slate-50 last:border-0">
            <span className="w-6 text-sm font-bold text-slate-300">{player.rank}</span>
            <div className="size-12 rounded-xl bg-slate-100 overflow-hidden border border-slate-50">
               <img src={player.avatar} alt="" className="size-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-800">{player.name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{player.league}</p>
            </div>
            <p className="text-sm font-extrabold text-slate-700">{player.score.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Fixed Personal Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-primary rounded-t-[2.5rem] flex items-center gap-4 shadow-[0_-10px_30px_rgba(19,91,236,0.2)]">
         <div className="px-3 py-1 bg-white/20 rounded-full text-white text-xs font-black">#42</div>
         <div className="size-12 rounded-full border-2 border-white overflow-hidden relative">
            <img src="https://picsum.photos/seed/me/100/100" alt="" className="size-full object-cover" />
            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-primary rounded-full"></div>
         </div>
         <div className="flex-1">
            <p className="text-white font-bold">You (J_Doe)</p>
            <p className="text-white/60 text-[10px] font-bold uppercase">Silver League</p>
         </div>
         <div className="text-right">
            <p className="text-white font-black">412,500</p>
            <p className="text-white/60 text-[8px] font-black uppercase tracking-widest">High Score</p>
         </div>
      </div>
    </div>
  );
};

export default LeaderboardScreen;
