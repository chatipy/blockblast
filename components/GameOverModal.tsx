
import React from 'react';

interface GameOverModalProps {
  score: number;
  bestScore: number;
  blocksCleared: number;
  onReviveAd: () => void;
  onTryAgain: () => void;
  onClose: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ score, bestScore, blocksCleared, onReviveAd, onTryAgain, onClose }) => {
  const isNewBest = score >= bestScore && score > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Game Over</p>
          
          <div className="flex justify-center mb-4">
            <span className="material-symbols-outlined text-primary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          </div>

          <h2 className="text-5xl font-extrabold text-slate-800 mb-2">{score.toLocaleString()}</h2>
          
          {isNewBest ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-bold uppercase tracking-wide mb-8">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              New Personal Best!
            </div>
          ) : (
            <div className="h-4 mb-8"></div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 rounded-2xl p-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Previous Best</p>
              <p className="text-lg font-bold text-slate-700">{bestScore.toLocaleString()}</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Blocks Cleared</p>
              <p className="text-lg font-bold text-slate-700">{blocksCleared}</p>
            </div>
          </div>

          <div className="space-y-4">
            <button 
              onClick={onReviveAd}
              className="w-full py-4 bg-primary text-white font-black text-lg rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              Revive <span className="text-[10px] px-1.5 py-0.5 bg-white/20 rounded ml-1 font-bold">AD</span>
            </button>
            <button 
              onClick={onTryAgain}
              className="w-full py-4 bg-white border-2 border-slate-100 text-slate-600 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
            >
              <span className="material-symbols-outlined">refresh</span>
              Try Again
            </button>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6 px-2">
            <button className="flex items-center gap-1 text-slate-400 text-sm font-medium">
              <span className="material-symbols-outlined text-lg">share</span>
              Share Score
            </button>
            <div className="flex gap-4 text-slate-400">
               <span className="material-symbols-outlined cursor-pointer hover:text-slate-600" onClick={onClose}>home</span>
               <span className="material-symbols-outlined cursor-pointer hover:text-slate-600">settings</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
