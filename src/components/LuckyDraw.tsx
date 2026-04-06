import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, UserCheck, Settings2, Trash2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LuckyDrawProps {
  names: string[];
}

export default function LuckyDraw({ names }: LuckyDrawProps) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentName, setCurrentName] = useState<string | null>(null);
  const [winners, setWinners] = useState<string[]>([]);
  const [allowDuplicates, setAllowDuplicates] = useState(false);
  const [availableNames, setAvailableNames] = useState<string[]>([]);

  useEffect(() => {
    setAvailableNames(names);
  }, [names]);

  const startDraw = useCallback(() => {
    if (availableNames.length === 0) {
      alert('名单已空，请重新设置或允许重复抽取');
      return;
    }

    setIsDrawing(true);
    let counter = 0;
    const duration = 2000; // 2 seconds animation
    const interval = 50; // Update every 50ms
    const totalSteps = duration / interval;

    const timer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * availableNames.length);
      setCurrentName(availableNames[randomIndex]);
      counter++;

      if (counter >= totalSteps) {
        clearInterval(timer);
        const finalWinner = availableNames[Math.floor(Math.random() * availableNames.length)];
        setCurrentName(finalWinner);
        setIsDrawing(false);
        setWinners(prev => [finalWinner, ...prev]);
        
        if (!allowDuplicates) {
          setAvailableNames(prev => prev.filter(n => n !== finalWinner));
        }

        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6366f1', '#a855f7', '#ec4899']
        });
      }
    }, interval);
  }, [availableNames, allowDuplicates]);

  const resetDraw = () => {
    setWinners([]);
    setAvailableNames(names);
    setCurrentName(null);
  };

  const clearWinners = () => {
    setWinners([]);
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={allowDuplicates}
                onChange={(e) => setAllowDuplicates(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </div>
            <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">
              允许重复中奖
            </span>
          </label>
          <div className="text-sm text-slate-500">
            剩余人数: <span className="font-bold text-indigo-600">{availableNames.length}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={resetDraw}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-indigo-600 transition-all shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            重置名单
          </button>
          <button
            onClick={clearWinners}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-100 rounded-lg hover:bg-red-50 transition-all shadow-sm"
          >
            <Trash2 className="w-4 h-4" />
            清空记录
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative min-h-[300px] flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-12 shadow-2xl overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" />
        </div>

        <AnimatePresence mode="wait">
          {currentName ? (
            <motion.div
              key={currentName}
              initial={{ scale: 0.5, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className={cn(
                "text-6xl md:text-8xl font-black text-white tracking-tighter drop-shadow-2xl text-center z-10",
                isDrawing ? "animate-pulse" : ""
              )}
            >
              {currentName}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/80 text-xl font-medium z-10 text-center"
            >
              准备好了吗？点击下方按钮开始抽奖！
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={startDraw}
          disabled={isDrawing || availableNames.length === 0}
          className={cn(
            "mt-12 px-12 py-4 bg-white text-indigo-600 rounded-full font-bold text-xl shadow-xl hover:scale-105 active:scale-95 transition-all z-10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3",
            isDrawing ? "animate-bounce" : ""
          )}
        >
          {isDrawing ? (
            <>抽取中...</>
          ) : (
            <>
              <Trophy className="w-6 h-6" />
              开始抽奖
            </>
          )}
        </button>
      </div>

      {/* Winners List */}
      {winners.length > 0 && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600" />
            中奖记录 ({winners.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {winners.map((winner, idx) => (
              <motion.div
                key={`${winner}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-indigo-100 p-3 rounded-xl shadow-sm flex items-center justify-center text-slate-700 font-medium relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                <span className="truncate">{winner}</span>
                <div className="absolute -right-2 -bottom-2 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Trophy className="w-8 h-8 rotate-12" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
