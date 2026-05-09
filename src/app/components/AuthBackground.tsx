"use client";

import React, { useEffect, useRef } from 'react';

export default function AuthBackground() {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame: number;
    let t = 0;

    const animate = () => {
      t += 0.003;
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate(${Math.sin(t * 0.7) * 40}px, ${Math.cos(t * 0.5) * 30}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate(${Math.cos(t * 0.6) * 50}px, ${Math.sin(t * 0.8) * 40}px)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translate(${Math.sin(t * 0.4) * 35}px, ${Math.cos(t * 0.9) * 45}px)`;
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(57,255,20,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Orb 1 - green large */}
      <div
        ref={orb1Ref}
        className="orb orb-green"
        style={{ width: '600px', height: '600px', top: '-100px', left: '-100px' }}
      />

      {/* Orb 2 - blue */}
      <div
        ref={orb2Ref}
        className="orb orb-blue"
        style={{ width: '500px', height: '500px', bottom: '-80px', right: '-80px' }}
      />

      {/* Orb 3 - purple mid */}
      <div
        ref={orb3Ref}
        className="orb orb-purple"
        style={{ width: '400px', height: '400px', top: '40%', left: '40%' }}
      />

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-[2px] opacity-[0.04] pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(57,255,20,0.8), transparent)',
          animation: 'scan-line 6s linear infinite',
        }}
      />
    </div>
  );
}