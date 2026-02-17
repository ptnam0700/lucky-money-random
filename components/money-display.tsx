'use client';

import { useEffect, useState } from 'react';

interface MoneyDisplayProps {
  amount: number;
  message: string;
  isVisible: boolean;
}

export default function MoneyDisplay({ amount, message, isVisible }: MoneyDisplayProps) {
  const [displayAmount, setDisplayAmount] = useState(0);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      setDisplayAmount(0);
      setShowAnimation(false);
      return;
    }

    setShowAnimation(true);

    // Animate the counter
    const duration = 1500;
    const steps = 60;
    const stepValue = amount / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += stepValue;
      if (current >= amount) {
        setDisplayAmount(amount);
        clearInterval(interval);
      } else {
        setDisplayAmount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [isVisible, amount]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none flex flex-col items-center justify-center">
      {/* Money amount with animation */}
      <div
        className={`text-center ${showAnimation ? 'animate-money-bounce' : ''}`}
        style={{
          animation: showAnimation ? 'money-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)' : 'none',
        }}
      >
        <div className="text-7xl sm:text-9xl font-black text-yellow-400 mb-2" style={{
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5), 0 0 20px rgba(251, 191, 36, 0.8), 0 0 40px rgba(217, 119, 6, 0.6)'
        }}>
          {displayAmount.toLocaleString('vi-VN')}
        </div>
        <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          VND
        </div>

        {/* Lucky message */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl shadow-xl border-2 border-yellow-300 max-w-xs mx-auto">
          <p className="text-lg sm:text-xl font-bold italic">{message}</p>
        </div>
      </div>

      {/* Confetti-like sparkles around money */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 80;
        const y = Math.sin(angle) * 80;

        return (
          <div
            key={i}
            className="absolute w-3 h-3 rounded-full animate-pulse"
            style={{
              background: ['#fbbf24', '#f59e0b', '#fef08a', '#dc2626'][i % 4],
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              animation: `float 2s ease-in-out infinite`,
              animationDelay: `${i * 0.1}s`,
              opacity: 0.8,
            }}
          />
        );
      })}
    </div>
  );
}
