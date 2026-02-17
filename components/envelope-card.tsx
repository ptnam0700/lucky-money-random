'use client';

import { useState } from 'react';

interface Envelope {
  id: string;
  amount: number;
  message: string;
  opened: boolean;
}

interface EnvelopeCardProps {
  envelope: Envelope;
  onOpen: (id: string) => void;
  isPickable: boolean;
}

export function EnvelopeCard({ envelope, onOpen, isPickable }: EnvelopeCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleClick = () => {
    if (isPickable && !envelope.opened && !isFlipping) {
      setIsFlipping(true);
      setTimeout(() => {
        onOpen(envelope.id);
        setIsFlipping(false);
      }, 300);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative w-full h-40 cursor-pointer transition-all transform ${
        isPickable && !envelope.opened ? 'hover:scale-105 hover:rotate-2' : ''
      } ${isFlipping ? 'animate-flip' : ''}`}
      style={{
        perspective: '1000px',
      }}
    >
      {envelope.opened ? (
        // Opened envelope
        <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl p-4 flex flex-col items-center justify-center border-2 border-accent shadow-xl">
          <div className="text-center">
            <p className="text-3xl mb-2">🧧</p>
            <p className="font-bold text-primary text-2xl">{envelope.amount.toLocaleString('vi-VN')} đ</p>
            <p className="text-sm text-amber-900 mt-2 italic max-w-full break-words">{envelope.message}</p>
          </div>
        </div>
      ) : (
        // Closed envelope
        <div className={`w-full h-full bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-4 flex flex-col items-center justify-center border-2 border-primary shadow-xl ${
          isPickable ? 'hover:shadow-2xl animate-float' : ''
        }`}>
          <div className="text-center">
            <p className="text-5xl animate-bounce">🧧</p>
            <p className="text-white font-bold text-sm mt-2">NHẤN ĐỂ MỞ</p>
            <p className="text-yellow-300 text-2xl font-bold mt-1">?</p>
          </div>
          {/* Envelope top flap decoration */}
          <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-red-700 to-red-600 rounded-t-2xl border-b border-red-800"></div>
          {/* Gold stripe */}
          <div className="absolute right-2 top-8 h-24 w-3 bg-gradient-to-b from-amber-300 to-amber-200 rounded-full opacity-50"></div>
        </div>
      )}
    </div>
  );
}
