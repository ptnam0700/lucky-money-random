'use client';

import { useEffect, useState } from 'react';

interface GoldenHorseProps {
  trigger: boolean;
}

export default function GoldenHorse({ trigger }: GoldenHorseProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!trigger) {
      setShow(false);
      return;
    }

    setShow(true);

    // Auto hide after animation completes
    const timer = setTimeout(() => {
      setShow(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, [trigger]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Golden horse SVG */}
      <svg
        className="absolute top-1/3 animate-horse-run-across"
        width="200"
        height="120"
        viewBox="0 0 200 120"
        style={{
          left: '-200px',
          filter: 'drop-shadow(0 0 20px rgba(251, 191, 36, 0.8)) drop-shadow(0 0 40px rgba(217, 119, 6, 0.6))',
          animation: 'horse-run-across 3s ease-in-out forwards',
        }}
      >
        {/* Horse body */}
        <ellipse cx="100" cy="60" rx="50" ry="35" fill="#fbbf24" />

        {/* Horse neck */}
        <ellipse cx="140" cy="50" rx="20" ry="30" fill="#f59e0b" transform="rotate(25 140 50)" />

        {/* Horse head */}
        <circle cx="160" cy="30" r="20" fill="#fbbf24" />

        {/* Horse ear */}
        <polygon points="160,10 155,0 165,5" fill="#f59e0b" />

        {/* Horse snout */}
        <ellipse cx="175" cy="32" rx="12" ry="10" fill="#f59e0b" />

        {/* Horse legs */}
        <rect x="80" y="90" width="10" height="30" fill="#d97706" />
        <rect x="100" y="90" width="10" height="30" fill="#d97706" />
        <rect x="110" y="90" width="10" height="30" fill="#d97706" />
        <rect x="130" y="90" width="10" height="30" fill="#d97706" />

        {/* Horse tail */}
        <path
          d="M 60 70 Q 40 60, 30 40"
          stroke="#d97706"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Mane */}
        <path
          d="M 140 35 Q 145 20, 150 10"
          stroke="#d97706"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        {/* Gold accent - glowing effect */}
        <circle cx="100" cy="60" r="55" fill="none" stroke="#fef08a" strokeWidth="2" opacity="0.5" />
      </svg>

      {/* Particle trail following the horse */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-4 h-4 rounded-full"
          style={{
            background: `radial-gradient(circle, #fef08a, #fbbf24)`,
            boxShadow: '0 0 10px #fbbf24, 0 0 20px #f59e0b',
            animation: `horse-run-across 3s ease-in-out forwards`,
            animationDelay: `${i * 0.1 + 0.2}s`,
            left: `-200px`,
            top: `calc(33% + ${i * 8}px)`,
          }}
        />
      ))}

      {/* Celebratory text */}
      <div
        className="fixed top-20 left-1/2 transform -translate-x-1/2 text-center"
        style={{
          animation: 'horse-run-across 3s ease-in-out forwards',
        }}
      >
        <div className="text-4xl sm:text-5xl font-black glow-gold mb-2 animate-bounce">
          🐴 JACKPOT! 🐴
        </div>
        <p className="text-yellow-600 font-bold text-lg sm:text-xl">Year of the Horse!</p>
      </div>
    </div>
  );
}
