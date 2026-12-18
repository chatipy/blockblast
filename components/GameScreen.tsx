
import React, { useState, useEffect, useRef } from 'react';
import { Shape, GridCell } from '../types';
import { GRID_SIZE } from '../constants';
import { 
  createEmptyGrid, 
  getRandomShape, 
  canPlaceShape, 
  placeShape, 
  checkLines, 
  isGameOver 
} from '../utils/gameLogic';
import { audioManager, SOUND_URLS } from '../utils/audio';
import GameOverModal from './GameOverModal';
import { showInterstitial } from '../utils/admob';
import { hideNativeAdvancedAd, showNativeAdvancedAd } from '../utils/nativeAdvancedAd';
import { initializeAdMob } from '../utils/admob';

interface GameScreenProps {
  bestScore: number;
  onUpdateBest: (score: number) => void;
  onHome: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ bestScore, onUpdateBest, onHome }) => {
  const [grid, setGrid] = useState<GridCell[][]>(createEmptyGrid());
  const [stagedShapes, setStagedShapes] = useState<(Shape | null)[]>([null, null, null]);
  const [score, setScore] = useState(0);
  const [totalCleared, setTotalCleared] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [draggingPiece, setDraggingPiece] = useState<{ idx: number; x: number; y: number; initialX: number; initialY: number } | null>(null);
  const [hoverPos, setHoverPos] = useState<{ r: number; c: number } | null>(null);
  const [combo, setCombo] = useState(0);
  const [lastClearEffect, setLastClearEffect] = useState<{ text: string; id: number } | null>(null);
  const [clearingCells, setClearingCells] = useState<{ r: number; c: number }[]>([]);
  const [placedCells, setPlacedCells] = useState<{ r: number; c: number }[]>([]);
  const [muted, setMuted] = useState(audioManager.isMuted());

  const containerRef = useRef<HTMLDivElement>(null);

  const nativeAdHeightPx = 110;

  useEffect(() => {
    (async () => {
      await initializeAdMob();
      await showNativeAdvancedAd(nativeAdHeightPx);
    })();

    return () => {
      hideNativeAdvancedAd();
    };
  }, []);

  // Initialize shapes
  useEffect(() => {
    setStagedShapes([getRandomShape(), getRandomShape(), getRandomShape()]);
  }, []);

  // Check for game over
  useEffect(() => {
    if (stagedShapes.every(s => s === null)) {
      setStagedShapes([getRandomShape(), getRandomShape(), getRandomShape()]);
    } else {
      if (isGameOver(grid, stagedShapes)) {
        setTimeout(() => {
          setGameOver(true);
          audioManager.play(SOUND_URLS.GAMEOVER);
          if (score > bestScore) onUpdateBest(score);
        }, 600);
      }
    }
  }, [grid, stagedShapes, score, bestScore, onUpdateBest]);

  const handlePointerDown = (idx: number, e: React.PointerEvent) => {
    if (!stagedShapes[idx] || gameOver) return;
    audioManager.play(SOUND_URLS.TAP, 0.2);
    setDraggingPiece({
      idx,
      x: e.clientX,
      y: e.clientY,
      initialX: e.clientX,
      initialY: e.clientY
    });
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingPiece) return;
    setDraggingPiece(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);

    if (containerRef.current) {
      const gridEl = containerRef.current.querySelector('.game-grid');
      if (gridEl) {
        const rect = gridEl.getBoundingClientRect();
        const cellSize = rect.width / GRID_SIZE;
        const pieceY = e.clientY - (cellSize * 2.5);
        const pieceX = e.clientX;
        const relativeX = pieceX - rect.left;
        const relativeY = pieceY - rect.top;
        
        const currentShape = stagedShapes[draggingPiece.idx];
        if (currentShape) {
          const shapeWidth = currentShape.matrix[0].length;
          const shapeHeight = currentShape.matrix.length;
          const offsetR = Math.round((relativeY / cellSize) - (shapeHeight / 2));
          const offsetC = Math.round((relativeX / cellSize) - (shapeWidth / 2));

          if (canPlaceShape(grid, currentShape, offsetR, offsetC)) {
            setHoverPos({ r: offsetR, c: offsetC });
          } else {
            setHoverPos(null);
          }
        }
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!draggingPiece) return;

    if (hoverPos) {
      const currentShape = stagedShapes[draggingPiece.idx];
      if (currentShape) {
        audioManager.play(SOUND_URLS.PLACE);
        const placedGrid = placeShape(grid, currentShape, hoverPos.r, hoverPos.c);
        
        const newPlacedCells: {r: number, c: number}[] = [];
        for (let r = 0; r < currentShape.matrix.length; r++) {
          for (let c = 0; c < currentShape.matrix[r].length; c++) {
            if (currentShape.matrix[r][c]) {
              newPlacedCells.push({ r: hoverPos.r + r, c: hoverPos.c + c });
            }
          }
        }
        setPlacedCells(newPlacedCells);
        setTimeout(() => setPlacedCells([]), 300);

        const rowsToClear: number[] = [];
        const colsToClear: number[] = [];
        for (let r = 0; r < GRID_SIZE; r++) {
          if (placedGrid[r].every(cell => cell !== null)) rowsToClear.push(r);
        }
        for (let c = 0; c < GRID_SIZE; c++) {
          let full = true;
          for (let r = 0; r < GRID_SIZE; r++) {
            if (placedGrid[r][c] === null) { full = false; break; }
          }
          if (full) colsToClear.push(c);
        }

        const linesCleared = rowsToClear.length + colsToClear.length;
        
        if (linesCleared > 0) {
          audioManager.play(SOUND_URLS.CLEAR, 0.6);
          const cells: { r: number; c: number }[] = [];
          for (const r of rowsToClear) {
            for (let c = 0; c < GRID_SIZE; c++) cells.push({ r, c });
          }
          for (const c of colsToClear) {
            for (let r = 0; r < GRID_SIZE; r++) {
               if (!rowsToClear.includes(r)) cells.push({ r, c });
            }
          }
          setClearingCells(cells);
          
          const newCombo = combo + 1;
          setCombo(newCombo);
          
          if (newCombo > 1) {
            audioManager.play(SOUND_URLS.COMBO, 0.4);
          }
          
          let comboText = "";
          if (linesCleared >= 2) comboText = "MULTIPLE!";
          if (newCombo >= 2) comboText = `${newCombo}x COMBO!`;
          if (linesCleared >= 3) comboText = "INCREDIBLE!";
          
          if (comboText) setLastClearEffect({ text: comboText, id: Date.now() });

          setTimeout(() => {
            const { newGrid } = checkLines(placedGrid);
            setGrid(newGrid);
            setClearingCells([]);
          }, 300);

          const piecesCount = currentShape.matrix.flat().filter(Boolean).length;
          const gain = piecesCount + (linesCleared * 20 * GRID_SIZE) * newCombo;
          setScore(s => s + gain);
          setTotalCleared(t => t + (linesCleared * GRID_SIZE));
        } else {
          setCombo(0);
          setGrid(placedGrid);
          const piecesCount = currentShape.matrix.flat().filter(Boolean).length;
          setScore(s => s + piecesCount);
        }

        const newStaged = [...stagedShapes];
        newStaged[draggingPiece.idx] = null;
        setStagedShapes(newStaged);
      }
    }

    setDraggingPiece(null);
    setHoverPos(null);
  };

  const toggleMute = () => {
    const newState = audioManager.toggleMute();
    setMuted(newState);
    if (!newState) audioManager.play(SOUND_URLS.TAP);
  };

  const resetGame = () => {
    audioManager.play(SOUND_URLS.TAP);
    setGrid(createEmptyGrid());
    setStagedShapes([getRandomShape(), getRandomShape(), getRandomShape()]);
    setScore(0);
    setTotalCleared(0);
    setCombo(0);
    setGameOver(false);
    setPlacedCells([]);
  };

  const reviveWithAd = async () => {
    audioManager.play(SOUND_URLS.TAP);
    const didShow = await showInterstitial();
    if (didShow) {
      resetGame();
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative flex h-screen w-full flex-col soft-gradient max-w-md mx-auto shadow-2xl overflow-hidden touch-none"
      style={{ paddingBottom: nativeAdHeightPx }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <header className="flex items-center justify-between px-6 pt-12 pb-4">
        <button onClick={() => { audioManager.play(SOUND_URLS.TAP); onHome(); }} className="flex items-center justify-center size-10 rounded-full bg-white/80 shadow-sm text-slate-600 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Score</span>
          <h1 className="text-4xl font-extrabold text-slate-800 leading-none">{score.toLocaleString()}</h1>
        </div>
        <button 
          onClick={toggleMute}
          className="flex items-center justify-center size-10 rounded-full bg-primary/10 text-primary relative active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined">
            {muted ? 'volume_off' : 'volume_up'}
          </span>
        </button>
      </header>

      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-slate-100">
          <span className="material-symbols-outlined text-amber-500 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          <span className="text-sm font-bold text-slate-600">Best: {bestScore.toLocaleString()}</span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 relative">
        {lastClearEffect && (
          <div key={lastClearEffect.id} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full z-20 pointer-events-none">
            <span className="text-3xl font-black text-primary drop-shadow-lg animate-float-up italic whitespace-nowrap">
              {lastClearEffect.text}
            </span>
          </div>
        )}

        <div className="game-grid aspect-square w-full max-w-[360px] bg-amber-900/5 p-2 rounded-2xl border-4 border-amber-900/5 shadow-inner grid grid-cols-8 grid-rows-8 gap-1 relative">
          {grid.map((row, r) => 
            row.map((cell, c) => {
              const isClearing = clearingCells.some(cell => cell.r === r && cell.c === c);
              const isJustPlaced = placedCells.some(cell => cell.r === r && cell.c === c);
              const isHovered = hoverPos && 
                                draggingPiece && 
                                stagedShapes[draggingPiece.idx] && 
                                r >= hoverPos.r && 
                                r < hoverPos.r + stagedShapes[draggingPiece.idx]!.matrix.length &&
                                c >= hoverPos.c && 
                                c < hoverPos.c + stagedShapes[draggingPiece.idx]!.matrix[0].length &&
                                stagedShapes[draggingPiece.idx]!.matrix[r - hoverPos.r][c - hoverPos.c];

              return (
                <div 
                  key={`${r}-${c}`}
                  className={`rounded-lg border grid-cell-shadow transition-all duration-200 ${
                    cell ? 'shadow-md wood-texture' : 'bg-black/5 border-black/5'
                  } ${isHovered ? 'opacity-40 scale-95' : ''} ${isClearing ? 'animate-clear' : ''} ${isJustPlaced ? 'animate-place-pop' : ''}`}
                  style={{ backgroundColor: cell || (isHovered ? stagedShapes[draggingPiece.idx]!.color : undefined) }}
                >
                  {cell && <div className="w-full h-full opacity-20 bg-gradient-to-br from-white to-transparent"></div>}
                </div>
              );
            })
          )}
        </div>
      </main>

      <footer className="px-6 pb-12 pt-4">
        <div className="flex items-center justify-between h-32 bg-white/50 rounded-3xl p-4 border border-white backdrop-blur-sm shadow-sm">
          {stagedShapes.map((shape, idx) => (
            <div key={idx} className="flex-1 h-full flex items-center justify-center relative">
              {shape && (
                <div 
                  className={`cursor-grab active:cursor-grabbing transition-transform ${draggingPiece?.idx === idx ? 'opacity-0 scale-50' : 'hover:scale-105 active:scale-95'}`}
                  onPointerDown={(e) => handlePointerDown(idx, e)}
                >
                  <div className="grid gap-0.5" style={{ 
                    gridTemplateColumns: `repeat(${shape.matrix[0].length}, minmax(0, 1fr))`,
                  }}>
                    {shape.matrix.map((row, r) => 
                      row.map((cell, c) => (
                        <div 
                          key={`${r}-${c}`}
                          className={`size-4 rounded shadow-sm border border-black/10 wood-texture ${cell ? '' : 'invisible'}`}
                          style={{ backgroundColor: shape.color }}
                        >
                          {cell && <div className="w-full h-full opacity-20 bg-gradient-to-br from-white to-transparent"></div>}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center mt-6 text-slate-400 text-xs font-medium flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-sm">touch_app</span>
          Drag blocks to the grid to play
        </p>
      </footer>

      {draggingPiece && stagedShapes[draggingPiece.idx] && (
        <div 
          className="fixed pointer-events-none z-50 transition-none"
          style={{ 
            left: draggingPiece.x, 
            top: draggingPiece.y,
            transform: 'translate(-50%, -180%)' // Elevated above touch
          }}
        >
          <div className="grid gap-1 scale-150" style={{ 
            gridTemplateColumns: `repeat(${stagedShapes[draggingPiece.idx]!.matrix[0].length}, minmax(0, 1fr))`,
          }}>
            {stagedShapes[draggingPiece.idx]!.matrix.map((row, r) => 
              row.map((cell, c) => (
                <div 
                  key={`${r}-${c}`}
                  className={`size-6 rounded-lg shadow-2xl border border-black/10 wood-texture ${cell ? '' : 'invisible'}`}
                  style={{ backgroundColor: stagedShapes[draggingPiece.idx]!.color }}
                >
                  {cell && <div className="w-full h-full opacity-20 bg-gradient-to-br from-white to-transparent"></div>}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {gameOver && (
        <GameOverModal 
          score={score} 
          bestScore={bestScore} 
          blocksCleared={totalCleared}
          onReviveAd={reviveWithAd}
          onTryAgain={resetGame}
          onClose={() => { audioManager.play(SOUND_URLS.TAP); onHome(); }}
        />
      )}
    </div>
  );
};

export default GameScreen;
