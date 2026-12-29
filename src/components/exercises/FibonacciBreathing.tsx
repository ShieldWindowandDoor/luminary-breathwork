"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Settings, X, ArrowLeft, Info, Aperture } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Phase = 'inhale' | 'exhale';
type Direction = 'ascending' | 'descending' | 'pyramid';

interface StageDef {
    in: number;
    ex: number;
    name: string;
    inCue: string;
    exCue: string;
}

const FIBONACCI_STAGES: StageDef[] = [
    { in: 2, ex: 1, name: "2 in, 1 out", inCue: "", exCue: "" },
    { in: 3, ex: 2, name: "3 in, 2 out", inCue: "", exCue: "" },
    { in: 5, ex: 3, name: "5 in, 3 out", inCue: "", exCue: "" },
    { in: 8, ex: 5, name: "8 in, 5 out", inCue: "", exCue: "" },
    { in: 13, ex: 8, name: "13 in, 8 out", inCue: "", exCue: "" }
];

export default function FibonacciBreathing({ onBack }: { onBack?: () => void }) {
  const [isActive, setIsActive] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  
  // Settings
  const [direction, setDirection] = useState<Direction>('pyramid');
  const [maxStageIndex, setMaxStageIndex] = useState(3); // Default to 8 in, 5 out (8 in / 5 out)
  const [targetRounds, setTargetRounds] = useState(3);
  const [toneEnabled, setToneEnabled] = useState(true);
  
  // Active state
  const [sequencePlan, setSequencePlan] = useState<number[]>([]);
  const [planIndex, setPlanIndex] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<Phase>('inhale');
  const [phaseTimeLeft, setPhaseTimeLeft] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Audio Refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const initAudio = () => {
      if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
          oscRef.current = audioCtxRef.current.createOscillator();
          gainRef.current = audioCtxRef.current.createGain();

          oscRef.current.type = 'sine';
          oscRef.current.frequency.value = 528;

          oscRef.current.connect(gainRef.current);
          gainRef.current.connect(audioCtxRef.current.destination);

          gainRef.current.gain.value = 0;
          oscRef.current.start();
      }
      
      if (audioCtxRef.current.state === 'suspended') {
          // Rejects if the exercise closes before the browser has allowed sound.
          audioCtxRef.current.resume().catch(() => {});
      }
  };

  const playTone = () => {
      if (audioCtxRef.current && gainRef.current) {
          // Gentle fade in
          gainRef.current.gain.setTargetAtTime(0.08, audioCtxRef.current.currentTime, 1.0);
      }
  };

  const stopTone = () => {
      if (audioCtxRef.current && gainRef.current) {
          // Gentle fade out
          gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.5);
      }
  };

  useEffect(() => {
     return () => {
         if (audioCtxRef.current) {
             audioCtxRef.current.close().catch(() => {});
             audioCtxRef.current = null;
         }
     };
  }, []);

  const triggerHaptic = (intensity: number) => {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
          // Base vibration of 30ms, scaled up by the fibonacci intensity
          navigator.vibrate(Math.min(30 + intensity * 15, 200));
      }
  };

  const startSession = () => {
      if (toneEnabled) {
          initAudio();
          playTone();
      }
      
      // Build the plan
      const plan: number[] = [];
      for (let r = 0; r < targetRounds; r++) {
         if (direction === 'ascending') {
              for(let i=0; i<=maxStageIndex; i++) plan.push(i);
         } else if (direction === 'descending') {
              for(let i=maxStageIndex; i>=0; i--) plan.push(i);
         } else if (direction === 'pyramid') {
              for(let i=0; i<=maxStageIndex; i++) plan.push(i);
              for(let i=maxStageIndex-1; i>=0; i--) plan.push(i);
         }
      }
      
      setSequencePlan(plan);
      setPlanIndex(0);
      setCurrentPhase('inhale');
      
      if (plan.length > 0) {
          setPhaseTimeLeft(FIBONACCI_STAGES[plan[0]].in);
          triggerHaptic(FIBONACCI_STAGES[plan[0]].in);
      }
      
      setIsActive(true);
  };

  const endSession = () => {
     setIsActive(false);
     stopTone();
  };

  useEffect(() => {
    if (!isActive || sequencePlan.length === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    let localPhase = currentPhase;
    let localPhaseTimeLeft = phaseTimeLeft;
    let localPlanIndex = planIndex;

    const tick = () => {
        const step = 0.05;
        localPhaseTimeLeft -= step;
        
        if (localPhaseTimeLeft <= 0.02) {
            // Time to transition
            const currentStageDef = FIBONACCI_STAGES[sequencePlan[localPlanIndex]];
            
            if (localPhase === 'inhale') {
                localPhase = 'exhale';
                localPhaseTimeLeft = currentStageDef.ex;
                triggerHaptic(currentStageDef.ex);
            } else {
                // Done with exhale, move to next stage in plan
                localPlanIndex += 1;
                if (localPlanIndex >= sequencePlan.length) {
                    endSession();
                    return;
                }
                localPhase = 'inhale';
                localPhaseTimeLeft = FIBONACCI_STAGES[sequencePlan[localPlanIndex]].in;
                triggerHaptic(FIBONACCI_STAGES[sequencePlan[localPlanIndex]].in);
            }
            
            setPlanIndex(localPlanIndex);
            setCurrentPhase(localPhase);
        }
        
        setPhaseTimeLeft(Math.max(0, localPhaseTimeLeft));
    };

    timerRef.current = setInterval(tick, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, sequencePlan]); // Dependency array rebuilt minimally

  const currentStage = sequencePlan.length > 0 && planIndex < sequencePlan.length 
          ? FIBONACCI_STAGES[sequencePlan[planIndex]] 
          : FIBONACCI_STAGES[0];

  const formatTime = (seconds: number) => {
    const s = Math.max(0, seconds);
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate a ratio for visuals
  const baseTime = currentPhase === 'inhale' ? currentStage.in : currentStage.ex;
  const progressRatio = isActive ? Math.max(0, phaseTimeLeft / baseTime) : 1;

  // The spiral/nautilus visual logic
  // The scale represents how deep we are in the sequence. max scale at maxStageIndex
  const globalScale = 1 + (sequencePlan.length > 0 ? (sequencePlan[planIndex] * 0.2) : 0);
  
  return (
    <div className="absolute inset-0 flex flex-col p-4 overflow-y-auto bg-ink">
      
      {!showSettings && onBack && (
         <div className="absolute top-4 left-4 z-20">
             <button onClick={() => { endSession(); onBack(); }} className="p-3 bg-[#2a251d] rounded-full hover:bg-[#4a4235] border border-[#5b5142] transition flex items-center justify-center">
                 <ArrowLeft className="w-5 h-5 text-gold" />
             </button>
         </div>
      )}

      {/* Info Toggle */}
      {!isActive && (
         <div className="absolute top-4 right-16 z-20">
            <button onClick={() => setShowInfo(!showInfo)} className="p-3 bg-[#2a251d] rounded-full hover:bg-[#4a4235] border border-[#5b5142] transition">
               <Info className="w-5 h-5 text-gold" />
            </button>
         </div>
      )}

      {/* Settings Toggle */}
      {!isActive && (
         <div className="absolute top-4 right-4 z-20">
            <button onClick={() => setShowSettings(!showSettings)} className="p-3 bg-[#2a251d] rounded-full hover:bg-[#4a4235] border border-[#5b5142] transition">
               <Settings className="w-5 h-5 text-gold" />
            </button>
         </div>
      )}

      <AnimatePresence>
         {showInfo && !isActive && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="absolute inset-0 z-30 bg-ink overflow-y-auto p-4 sm:p-8 flex flex-col pt-24"
            >
                <div className="max-w-md mx-auto w-full flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                       <h2 className="text-2xl font-medium text-gold">About Fibonacci Rhythm</h2>
                       <button onClick={() => setShowInfo(false)} className="p-2 bg-[#2a251d] rounded-full text-gold hover:text-gold transition">
                          <X className="w-5 h-5" />
                       </button>
                    </div>

                    <div className="p-6 rounded-3xl bg-[#2a251d] border border-[#5b5142] mb-6 text-gold space-y-4">
                       <p className="leading-relaxed">
                          In the Fibonacci sequence each number is the sum of the two before it: 1, 2, 3, 5, 8, 13. Here each breath uses two neighbors, so you go from 2 in and 1 out up to 8 in and 5 out, or 13 and 8 if you choose.
                       </p>
                       <p className="leading-relaxed">
                          The breath in is always the longer half, so it leaves you more alert than the sleep patterns do. Stop at a shorter count if the long ones feel tight.
                       </p>
                    </div>
                    
                    <button onClick={() => setShowInfo(false)} className="mt-8 py-4 bg-gold text-ink rounded-[10px] font-bold hover:bg-[#ffcf70] transition-colors">Close</button>
                </div>
            </motion.div>
         )}

         {showSettings && !isActive && (
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.95 }}
               className="absolute inset-0 z-30 bg-ink overflow-y-auto p-4 sm:p-8 flex flex-col"
            >
                <div className="max-w-md mx-auto w-full flex flex-col min-h-full pb-8 pt-4 gap-6">
                    <div className="flex justify-between items-center mb-2">
                       <h2 className="text-xl font-medium text-gold">Rhythm settings</h2>
                       <button onClick={() => setShowSettings(false)} className="p-2 bg-[#2a251d] rounded-full text-gold hover:text-gold transition">
                          <X className="w-5 h-5" />
                       </button>
                    </div>

                    <div className="p-6 rounded-3xl bg-[#2a251d] border border-[#5b5142] space-y-6">
                       <div>
                          <h3 className="text-sm font-bold text-gold mb-3">Direction Pattern</h3>
                          <div className="flex gap-2">
                              {['ascending', 'descending', 'pyramid'].map((dir) => (
                                  <button 
                                     key={dir}
                                     onClick={() => setDirection(dir as Direction)}
                                     className={`flex-1 text-sm sm:text-sm px-2 py-2 rounded-xl font-bold transition-colors ${direction === dir ? 'bg-gold text-ink' : 'bg-[#2a251d] text-gold hover:bg-[#4a4235]'}`}
                                  >
                                     {dir}
                                  </button>
                              ))}
                          </div>
                          <p className="text-sm text-gold mt-2">
                              {direction === 'ascending' && 'Starts small, continuously builds capacity.'}
                              {direction === 'descending' && 'Starts with deep capacity, tapers to stillness.'}
                              {direction === 'pyramid' && 'Expands naturally, then completely grounds and centers.'}
                          </p>
                       </div>

                       <div>
                          <div className="flex justify-between text-sm mb-3 mt-4">
                             <span className="text-gold font-bold text-sm">Peak Stage</span>
                             <span className="text-gold">
                                {FIBONACCI_STAGES[maxStageIndex].in}s In / {FIBONACCI_STAGES[maxStageIndex].ex}s Out
                             </span>
                          </div>
                          <input 
                             type="range" 
                             min={1} 
                             max={4} 
                             step={1}
                             value={maxStageIndex} 
                             onChange={(e) => setMaxStageIndex(parseInt(e.target.value))} 
                             className="w-full h-7 cursor-pointer accent-gold"
                          />
                          <p className="text-sm text-gold mt-2 text-center">{FIBONACCI_STAGES[maxStageIndex].name}</p>
                       </div>

                       <div className="pt-2">
                          <SettingSlider label="Total Rounds" value={targetRounds} min={1} max={10} step={1} onChange={setTargetRounds} color="amber" />
                       </div>

                       <div className="flex items-center justify-between pt-4 border-t border-[#5b5142]">
                           <span className="text-sm text-gold font-bold">Soft tone</span>
                           <button 
                               onClick={() => setToneEnabled(!toneEnabled)}
                               className={`w-12 h-6 rounded-full transition-colors relative ${toneEnabled ? 'bg-gold text-ink' : 'bg-[#2a251d]'}`}
                           >
                               <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${toneEnabled ? 'left-7' : 'left-1'}`} />
                           </button>
                       </div>
                    </div>

                    <div className="mt-auto pt-8 z-10 w-full mb-10">
                        <button onClick={() => setShowSettings(false)} className="w-full py-4 bg-gold text-ink rounded-[10px] font-bold hover:bg-[#ffcf70]">Done</button>
                    </div>
                </div>
            </motion.div>
         )}
      </AnimatePresence>

      <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto my-auto min-h-max pt-20 pb-20">
         
         {/* Visual Golden Spiral Representation */}
         <div className="relative w-64 h-64 sm:w-80 sm:h-80 mb-16 flex items-center justify-center flex-shrink-0">
            {/* Dark sacred geometry background layer */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Aperture className="w-full h-full text-gold" strokeWidth={0.5} />
            </div>

            {/* Pulsing layers inspired by fibonacci */}
            {isActive && (
                <div 
                    className="absolute rounded-full transition-all duration-[50ms] ease-linear border-2 border-[#5b5142] mix-blend-screen"
                    style={{
                        width: '100%',
                        height: '100%',
                        background: currentPhase === 'inhale' ? 'radial-gradient(circle, rgba(242,184,75,0.15) 0%, rgba(242,184,75,0) 70%)' : 'rgba(242,184,75,0)',
                        transform: currentPhase === 'inhale' ? `scale(${0.3 * globalScale + (1 - progressRatio) * 0.7 * globalScale})` : `scale(${1 * globalScale - (1 - progressRatio) * 0.7 * globalScale})`,
                        opacity: currentPhase === 'inhale' ? 1 - progressRatio * 0.3 : 0.7 + progressRatio * 0.3
                    }}
                ></div>
            )}
            
            {/* The inner shell lines that rotate */}
            <div 
                className="absolute w-full h-full"
                style={{
                    transition: 'transform 10s linear',
                    transform: isActive ? `rotate(${currentPhase === 'inhale' ? 180 : 0}deg)` : 'rotate(0deg)'
                }}
            >
               {Array.from({length: 6}).map((_, i) => (
                   <div
                       key={i}
                       className="absolute inset-0 border border-[#5b5142] rounded-full m-auto transition-all duration-1000 ease-in-out"
                       style={{
                           width: `${100 / Math.pow(1.618, i)}%`,
                           height: `${100 / Math.pow(1.618, i)}%`,
                           borderTopColor: isActive ? 'rgba(242,184,75,0.6)' : 'rgba(242,184,75,0.2)',
                           borderRightColor: 'transparent',
                           transform: `rotate(${i * 45}deg) scale(${isActive ? globalScale : 1})`,
                       }}
                   />
               ))}
            </div>
            
            <div className="relative z-10 flex flex-col items-center justify-center text-center rounded-full w-40 h-40 border border-[#5b5142] bg-ink">
               <span className="text-sm font-bold text-gold mb-1">
                   {isActive ? currentStage.name : 'Count'}
               </span>
               <span className="text-3xl sm:text-4xl font-medium text-gold">
                   {isActive ? (currentPhase === 'inhale' ? 'In' : 'Out') : 'Ready'}
               </span>
               
               {isActive && (
                  <span className="text-sm opacity-80 mt-2 text-gold px-3 py-1 rounded-full bg-[#2a251d]">
                      {phaseTimeLeft.toFixed(1)}s
                  </span>
               )}
            </div>
         </div>

         <div className="text-center z-10 space-y-4 mb-16 h-12">
            <AnimatePresence mode="popLayout">
                {isActive && (
                    <motion.div 
                        key={currentPhase + currentStage.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        className="text-lg sm:text-xl font-medium tracking-wide text-gold italic"
                    >
                        {currentPhase === 'inhale' ? currentStage.inCue : currentStage.exCue}
                    </motion.div>
                )}
                {!isActive && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm font-medium text-gold"
                    >
                        Align with the golden ratio
                    </motion.div>
                )}
            </AnimatePresence>
         </div>

         {/* Progress Bar */}
         {isActive && (
             <div className="w-full max-w-sm mb-12 px-6">
                 <div className="flex justify-between text-sm font-bold text-gold mb-2">
                     <span>Progress</span>
                     <span>Step {planIndex + 1} of {sequencePlan.length}</span>
                 </div>
                 <div className="w-full h-1.5 bg-[#2a251d] rounded-full overflow-hidden">
                     <div 
                         className="h-full bg-gold rounded-full transition-all duration-300 text-ink"
                         style={{ width: `${((planIndex + 1) / sequencePlan.length) * 100}%` }}
                     />
                 </div>
             </div>
         )}

         {/* Controls */}
         <div className="flex justify-center z-10 w-full mt-auto pb-8">
            {!isActive ? (
               <button 
                  onClick={startSession}
                  className="w-full max-w-xs px-10 py-5 rounded-[10px] bg-gold text-ink font-bold hover:bg-[#ffcf70] flex items-center justify-center gap-2 transition-transform active:scale-95"
               >
                  <Play className="w-5 h-5 fill-current" /> Start
               </button>
            ) : (
               <button 
                  onClick={endSession}
                  className="p-5 rounded-full bg-[#2a251d] border border-[#5b5142] hover:bg-[#4a4235] text-gold transition-colors"
               >
                  <Square className="w-6 h-6 fill-current text-opacity-50" />
               </button>
            )}
         </div>

      </div>
    </div>
  );
}

function SettingSlider({ label, value, min, max, step, onChange, color = 'teal' }: { label: string, value: number, min: number, max: number, step: number, onChange: (v: number) => void, color?: string }) {
   const isAmber = color === 'amber';
   return (
      <div className="space-y-3">
         <div className="flex justify-between text-sm">
            <span className={isAmber ? "text-gold font-bold text-sm" : "text-[#e8dfcd]"}>{label}</span>
            <span className={isAmber ? "text-gold" : "text-white"}>{value.toFixed(step % 1 !== 0 ? 1 : 0)}</span>
         </div>
         <input 
            type="range" 
            min={min} 
            max={max} 
            step={step}
            value={value} 
            onChange={(e) => onChange(parseFloat(e.target.value))} 
            className={`w-full h-1 ${isAmber ? 'bg-[#2a251d] accent-gold' : 'bg-[#4a4235] accent-gold'} rounded-lg cursor-pointer`}
         />
      </div>
   );
}
