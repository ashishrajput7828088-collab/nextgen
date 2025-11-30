import React, { useState, useEffect } from 'react';
import { MessageCircle, Zap, Award } from 'lucide-react';

export default function RobotMascot({ mood = 'happy', message = '', showBubble = true, onClick }) {
  const [isHovering, setIsHovering] = useState(false);
  const [internalMessage, setInternalMessage] = useState(message);
  
  useEffect(() => {
    if (message) {
      setInternalMessage(message);
    }
  }, [message]);

  // CSS-only 3D Robot approximation
  return (
    <div className="fixed bottom-10 right-10 z-50 pointer-events-none">
      <div className="relative w-32 h-40 pointer-events-auto cursor-pointer"
           onMouseEnter={() => setIsHovering(true)}
           onMouseLeave={() => setIsHovering(false)}
           onClick={onClick}
      >
        {/* Speech Bubble */}
        {(showBubble && internalMessage) && (
          <div className="absolute bottom-full right-0 mb-4 w-64 animate-in slide-in-from-bottom-2 fade-in duration-300">
             <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl rounded-br-none shadow-lg text-white text-sm relative">
                <div className="typing-effect text-glow">{internalMessage}</div>
             </div>
          </div>
        )}

        {/* Robot Body Container */}
        <div className={`transition-transform duration-500 ease-out transform preserve-3d ${isHovering ? 'scale-110 -translate-y-4' : 'animate-float'}`}>
          
          {/* Head */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-16 bg-gradient-to-br from-gray-100 to-gray-300 rounded-2xl shadow-lg border-2 border-white/50 z-20 flex items-center justify-center overflow-hidden box-glow">
            {/* Face Screen */}
            <div className="w-16 h-10 bg-black rounded-xl flex items-center justify-center gap-2 relative overflow-hidden">
              {/* Eyes */}
              <div className={`w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] transition-all duration-300 ${mood === 'wink' ? 'h-1' : ''} ${isHovering ? 'scale-125' : ''}`}></div>
              <div className={`w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] transition-all duration-300 ${mood === 'sad' ? 'h-1 translate-y-1' : ''} ${isHovering ? 'scale-125' : ''}`}></div>
              
              {/* Scan line */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent animate-scan"></div>
            </div>
            {/* Antenna */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-3 bg-gray-400"></div>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          </div>

          {/* Neck */}
          <div className="absolute top-14 left-1/2 -translate-x-1/2 w-8 h-4 bg-gray-600 rounded-full -z-10"></div>

          {/* Body */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-16 h-20 bg-gradient-to-br from-white to-gray-200 rounded-3xl shadow-xl border border-white/50 z-10 flex flex-col items-center pt-4">
            {/* Chest Light */}
            <div className="w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)] flex items-center justify-center animate-pulse-slow">
               <Zap className="w-3 h-3 text-white" />
            </div>
            <div className="mt-2 w-10 h-1 bg-gray-300 rounded-full"></div>
            <div className="mt-1 w-10 h-1 bg-gray-300 rounded-full"></div>
          </div>

          {/* Arms */}
          <div className={`absolute top-20 -left-2 w-4 h-12 bg-gray-300 rounded-full origin-top transition-all duration-500 ${isHovering ? 'rotate-[-150deg] translate-x-4' : 'rotate-12'}`}></div>
          <div className={`absolute top-20 -right-2 w-4 h-12 bg-gray-300 rounded-full origin-top transition-all duration-500 ${isHovering ? 'rotate-[150deg] -translate-x-4' : '-rotate-12'}`}></div>

          {/* Jetpack Flame */}
          <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-8 h-8 bg-cyan-500/50 blur-md rounded-full animate-pulse"></div>
          
        </div>
      </div>
    </div>
  );
}