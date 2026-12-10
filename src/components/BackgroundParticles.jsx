import React from 'react';

export default function BackgroundParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Navy / Purple Ambient Glow Orbs */}
      <div 
        className="absolute -top-40 -left-40 w-96 md:w-[36rem] h-96 md:h-[36rem] rounded-full bg-purple-900/15 blur-[128px]" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/3 -right-40 w-96 md:w-[32rem] h-96 md:h-[32rem] rounded-full bg-indigo-900/15 blur-[140px]" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-1/4 left-1/4 w-80 md:w-[28rem] h-80 md:h-[28rem] rounded-full bg-sky-950/20 blur-[130px]" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-40 right-1/4 w-96 md:w-[34rem] h-96 md:h-[34rem] rounded-full bg-purple-950/20 blur-[140px]" 
        aria-hidden="true" 
      />

      {/* Subtle Micro-Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_100%)]" />
    </div>
  );
}

