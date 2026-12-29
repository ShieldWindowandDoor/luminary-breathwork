"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play, Square } from 'lucide-react';
import { useAppContext } from '../../lib/store';

export default function Co2Test() {
  const { co2Scores, addCo2Score } = useAppContext();
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(0);
  const [lastScore, setLastScore] = useState<number | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const bestScore = co2Scores.reduce((max, s) => Math.max(max, s.durationSeconds), 0);
  const previousScore = co2Scores.length > 0 ? co2Scores[0].durationSeconds : null;

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 0.1);
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const startTest = () => {
    setTime(0);
    setLastScore(null);
    setIsActive(true);
  };

  const stopTest = () => {
    setIsActive(false);
    setLastScore(time);
    if (time > 0) {
       addCo2Score({
           id: Date.now().toString(),
           date: new Date().toISOString(),
           durationSeconds: time
       });
    }
  };

  const formatTime = (seconds: number) => {
    return seconds.toFixed(1) + 's';
  };

  const getScoreDetails = (score: number) => {
      if (score < 20) {
          return { label: 'Short. Try again when you are rested.' };
      } else if (score < 40) {
          return { label: 'About average.' };
      } else if (score < 60) {
          return { label: 'Good control.' };
      } else {
          return { label: 'Excellent control.' };
      }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative p-4">
      <div className="w-full max-w-sm mb-8 text-center space-y-2">
         <h3 className="text-2xl font-medium text-white">Long breath out test</h3>
         <p className="text-[#e8dfcd] text-sm leading-relaxed">
            Take a full breath in, then start the timer and breathe out <strong>as slowly as possible</strong>. 
            Stop the timer when you run out of air.
         </p>
      </div>

      <div className="relative w-full aspect-square max-w-[280px] sm:max-w-sm flex items-center justify-center mb-8">
         <div className={`absolute w-full h-full rounded-full border-4 transition-all duration-300 ${isActive ? 'border-gold scale-100 opacity-100' : 'border-[#5b5142] scale-95 opacity-50'}`}></div>
         
         <div className="relative z-10 flex flex-col items-center justify-center">
            <span className="text-6xl sm:text-7xl text-white">
               {formatTime(time)}
            </span>
         </div>
      </div>

      {lastScore !== null && (() => {
         const details = getScoreDetails(lastScore);
         return (
             <div className="mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-3xl font-bold mb-2 text-gold">{formatTime(lastScore)}</div>
                <div className="font-medium">
                   {details.label}
                </div>
             </div>
         );
      })()}

      {(previousScore !== null && !isActive && lastScore === null) && (
         <div className="mb-8 flex gap-6 text-center animate-in fade-in duration-500">
             <div className="flex flex-col items-center">
                 <span className="text-sm text-[#e8dfcd] font-bold">Last time</span>
                 <span className="text-lg text-white">{formatTime(previousScore)}</span>
             </div>
             <div className="w-px h-8 bg-[#2a251d]"></div>
             <div className="flex flex-col items-center">
                 <span className="text-sm text-[#e8dfcd] font-bold">Best</span>
                 <span className="text-lg text-gold">{formatTime(bestScore)}</span>
             </div>
         </div>
      )}

      {/* Controls */}
      <div className="flex justify-center z-10 w-full mt-auto pb-8">
         {!isActive ? (
            <button 
               onClick={startTest}
               className="w-full max-w-xs px-10 py-5 rounded-[10px] bg-gold font-bold hover:bg-[#ffcf70] flex items-center justify-center gap-2 transition-transform active:scale-95 text-ink"
            >
               <Play className="w-5 h-5 fill-current" /> Start
            </button>
         ) : (
            <button 
               onClick={stopTest}
               className="w-full max-w-xs px-10 py-5 rounded-[10px] bg-[#2a251d] border-2 border-[#5b5142] hover:bg-[#4a4235] font-bold flex items-center justify-center gap-2 transition-colors text-white"
            >
               <Square className="w-5 h-5 fill-current opacity-50" /> Out of air
            </button>
         )}
      </div>
    </div>
  );
}
