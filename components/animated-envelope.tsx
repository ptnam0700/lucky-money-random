'use client';

import { useState } from 'react';

interface AnimatedEnvelopeProps {
  onOpen: () => void;
  isAnimating: boolean;
}

export default function AnimatedEnvelope({ onOpen, isAnimating }: AnimatedEnvelopeProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen relative">
      <button
        onClick={onOpen}
        disabled={isAnimating}
        onMouseEnter={() => !isAnimating && setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`relative w-48 h-32 sm:w-64 sm:h-44 transition-all duration-300 ${
          isAnimating ? 'cursor-not-allowed opacity-0 pointer-events-none' : 'cursor-pointer opacity-100'
        } ${!isAnimating && isHovering ? 'scale-110' : 'scale-100'}`}
      >
        {/* Envelope glow background */}
        <div
          className={`absolute inset-0 rounded-2xl opacity-0 ${
            !isAnimating ? 'animate-glow-pulse' : ''
          }`}
          style={{
            boxShadow:
              '0 0 20px rgba(251, 191, 36, 0.4), 0 0 40px rgba(220, 38, 38, 0.2)',
          }}
        />

        {/* Main envelope body - Red gradient */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-b from-red-500 via-red-600 to-red-700 shadow-2xl flex flex-col items-center justify-center ${
            isAnimating ? 'animate-envelope-shake' : ''
          } transition-transform`}
          style={{
            transform: isAnimating ? 'scale(1)' : 'scale(1)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Envelope flap top */}
          <div
            className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-red-400 to-red-500 rounded-t-2xl flex items-center justify-center transition-transform"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%)',
            }}
          >
            <div className="text-5xl animate-bounce">🧧</div>
          </div>

          {/* Envelope bottom section */}
          <div className="w-full h-1/2 bg-gradient-to-b from-red-600 to-red-700 rounded-b-2xl flex items-center justify-center">
            <span className="text-sm font-bold text-black glow-gold">
              {isAnimating ? '...' : 'NHẤN'}
            </span>
          </div>

          {/* Gold accent line */}
          <div
            className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent"
            style={{ opacity: 0.6 }}
          />
        </div>

        {/* Subtle rotation when hovering */}
        {isHovering && !isAnimating && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              animation: 'rotate-gentle 2s ease-in-out infinite',
            }}
          />
        )}
      </button>

      {/* Decorative Chinese characters */}
      <div className="absolute top-20 left-10 text-4xl opacity-30 animate-float">恭</div>
      <div className="absolute bottom-20 right-10 text-4xl opacity-30 animate-float" style={{ animationDelay: '0.3s' }}>
        喜
      </div>
    </div>
  );
}
