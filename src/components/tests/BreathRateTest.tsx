"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Timer, Wind, RefreshCw } from 'lucide-react';
import { useAppContext } from '../../lib/store';

export default function BreathRateTest() {
  const [phase, setPhase] = useState<'idle' | 'running' | 'finished'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [breaths, setBreaths] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const { addBreathRateScore } = useAppContext();

  useEffect(() => {
    if (phase === 'running') {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setPhase('finished');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === 'finished') {
       addBreathRateScore({
           id: Date.now().toString(),
           date: new Date().toISOString(),
           bpm: breaths
       });
    }
  }, [phase]);

  const handleStart = () => {
    setBreaths(1);
    setSecondsLeft(60);
    setPhase('running');
  };

  const handleInhale = () => {
    if (phase === 'running') {
      setBreaths(prev => prev + 1);
    }
  };

  const getFeedback = (rate: number) => {
    if (rate <= 10) return "Slow and settled. This is what regular practice tends to look like.";
    if (rate <= 15) return "A relaxed resting rate. Most healthy adults sit between 12 and 20.";
    if (rate <= 20) return "Normal, at the busier end. A few minutes of Calm breathing in Rhythm usually brings it down.";
    return "Faster than most people at rest. Sit quietly for ten minutes and count again. If it is always this high, mention it to your doctor.";
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative p-4">
      {phase === 'idle' && (
        <div className="w-full max-w-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-[#2a251d] border border-[#5b5142] mx-auto flex items-center justify-center mb-6">
                 <Timer className="w-10 h-10 text-[#e8dfcd]" />
              </div>
              <h2 className="text-3xl font-medium mb-2">Breath Rate</h2>
              <p className="text-[#e8dfcd] text-sm mb-4">Count your breaths for one minute without changing them.</p>
              <div className="bg-[#2a251d] border border-[#5b5142] p-4 rounded-xl text-left">
                  <h4 className="text-sm font-bold text-white mb-2">How to start</h4>
                  <p className="text-[#e8dfcd] text-sm">Tap Start as you begin to breathe in. That counts as your first breath. Then tap the big button each time you breathe in.</p>
              </div>
           </div>
           
           <button 
              onClick={handleStart}
              className="w-full py-5 rounded-2xl bg-gold text-ink font-bold hover:bg-[#ffcf70] transition-transform active:scale-95"
           >
              Start
           </button>
        </div>
      )}

      {phase === 'running' && (
        <div className="w-full max-w-md flex flex-col items-center justify-center animate-in fade-in duration-500">
           <div className="text-7xl font-medium text-white mb-2">{secondsLeft}</div>
           <div className="text-sm font-bold text-[#e8dfcd] mb-12">seconds left</div>

           <div className="text-6xl font-medium text-white mb-4">{breaths}</div>
           <div className="text-sm font-bold text-[#e8dfcd] mb-12">breaths</div>

           <button 
              onPointerDown={handleInhale}
              className="w-64 h-64 rounded-full bg-[#2a251d] border border-gold text-gold hover:bg-[#4a4235] font-bold text-2xl transition-all active:scale-95 flex items-center justify-center"
           >
              Breathing in
           </button>
        </div>
      )}

      {phase === 'finished' && (
        <div className="w-full max-w-md space-y-8 animate-in zoom-in-95 duration-500">
           <div className="bg-ink border border-[#5b5142] p-8 rounded-3xl text-center">
              <div className="text-sm font-bold text-[#e8dfcd] mb-4">Your Breath Rate</div>
              <div className="text-7xl font-medium text-white mb-2">{breaths} <span className="text-3xl text-[#e8dfcd]">a minute</span></div>
              
              <p className="mt-6 text-lg">{getFeedback(breaths)}</p>
           </div>

           <button 
              onClick={() => setPhase('idle')}
              className="w-full py-4 rounded-xl bg-[#2a251d] text-white font-bold hover:bg-[#4a4235] transition"
           >
              Done
           </button>
        </div>
      )}
    </div>
  );
}
