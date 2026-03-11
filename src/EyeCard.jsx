import React, { useState, useEffect, useRef } from 'react';

const EyeCard = () => {
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  const [leftPupil, setLeftPupil] = useState({ x: 0, y: 0 });
  const [rightPupil, setRightPupil] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId;

    const handleMouseMove = (e) => {
      // Use requestAnimationFrame for smoother updates
      animationFrameId = requestAnimationFrame(() => {
        const updateEye = (eyeRef, setPupil) => {
          if (!eyeRef.current) return;
          
          const rect = eyeRef.current.getBoundingClientRect();
          const eyeCenterX = rect.left + rect.width / 2;
          const eyeCenterY = rect.top + rect.height / 2;
          
          const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
          
          // Eye diameter: 24 (96px), Pupil diameter: 8 (32px).
          // Maximum movement distance is (96 - 32) / 2 = 32px.
          // We limit it to 28px for a slightly more natural feeling (clamped within boundary).
          const maxDistance = 28;
          
          // Original distance to cursor
          const distanceToCursor = Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY);
          
          // Scale it smoothly so small movements also affect the eyes, 
          // but far movements cap at maxDistance
          const distance = Math.min(maxDistance, distanceToCursor * 0.15 + 10);
          
          const tx = Math.cos(angle) * distance;
          const ty = Math.sin(angle) * distance;
          
          // Store raw target coords; applying lerp inside render or css transition
          setPupil({ x: tx, y: ty });
        };

        updateEye(leftEyeRef, setLeftPupil);
        updateEye(rightEyeRef, setRightPupil);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="bg-white rounded-[2rem] shadow-[0_24px_50px_-12px_rgba(0,98,173,0.3)] overflow-hidden w-full max-w-sm transition-transform duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col">
      {/* The large colored square */}
      <div className="w-full aspect-[4/3] bg-[#0062AD] rounded-t-[2rem] flex items-center justify-center gap-8 relative p-4">
        {/* Left Eye */}
        <div 
          ref={leftEyeRef}
          className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[inset_0_4px_12px_rgba(0,0,0,0.2)] relative overflow-hidden shrink-0"
        >
          <div 
            className="w-8 h-8 bg-black rounded-full transition-transform duration-75 ease-out shadow-md"
            style={{ transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)` }}
          />
        </div>
        
        {/* Right Eye */}
        <div 
          ref={rightEyeRef}
          className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-[inset_0_4px_12px_rgba(0,0,0,0.2)] relative overflow-hidden shrink-0"
        >
          <div 
            className="w-8 h-8 bg-black rounded-full transition-transform duration-75 ease-out shadow-md"
            style={{ transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)` }}
          />
        </div>
      </div>

      {/* The text section */}
      <div className="p-8 pb-10 flex flex-col items-start bg-white h-auto border-t-[16px] border-white">
        <h1 className="text-[2.5rem] leading-none font-bold text-gray-900 mb-6 tracking-tight">#0062AD</h1>
        <div className="h-px w-full bg-gray-200 mb-6"></div>
        <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">Cookie Monster</h2>
        <h3 className="text-lg text-gray-500 font-medium tracking-wide mt-1">Sesame Street</h3>
      </div>
    </div>
  );
};

export default EyeCard;
