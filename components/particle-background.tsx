'use client';

import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
}

interface Lantern {
  id: number;
  left: number;
  top: number;
}

export default function ParticleBackground() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [lanterns, setLanterns] = useState<Lantern[]>([]);

  useEffect(() => {
    // Generate petals
    const generatedPetals = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
      size: 8 + Math.random() * 12,
      color: ['#f87171', '#fb923c', '#fbbf24', '#fef08a', '#fed7aa'][
        Math.floor(Math.random() * 5)
      ],
    }));
    setPetals(generatedPetals);

    // Generate lanterns
    const generatedLanterns = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: 10 + i * 18,
      top: 10 + Math.random() * 20,
    }));
    setLanterns(generatedLanterns);
  }, []);

  useEffect(() => {
    if (petals.length === 0) return;

    // Recreate petals periodically
    const timer = setInterval(() => {
      const newPetals = petals.map((petal) => ({
        ...petal,
        delay: Math.random() * 5,
      }));
      setPetals(newPetals);
    }, 12000);

    return () => clearInterval(timer);
  }, [petals]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Petals */}
      {petals.map((petal) => (
        <div
          key={`petal-${petal.id}`}
          className="absolute animate-petal-float"
          style={{
            left: `${petal.left}%`,
            top: '-20px',
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            background: petal.color,
            borderRadius: '50% 0 50% 0',
            animation: `petal-float ${petal.duration}s linear forwards`,
            animationDelay: `${petal.delay}s`,
            opacity: 0.6,
            transform: `rotate(${Math.random() * 360}deg)`,
            boxShadow: `0 0 ${petal.size / 2}px ${petal.color}`,
          }}
        />
      ))}

      {/* Lanterns */}
      {lanterns.map((lantern) => (
        <div
          key={`lantern-${lantern.id}`}
          className="absolute animate-lantern-bob"
          style={{
            left: `${lantern.left}%`,
            top: `${lantern.top}%`,
            animation: `lantern-bob 4s ease-in-out infinite, rotate-gentle 6s ease-in-out infinite`,
            animationDelay: `${lantern.id * 0.3}s, ${lantern.id * 0.2}s`,
          }}
        >
          {/* Lantern SVG */}
          <svg width="40" height="60" viewBox="0 0 40 60">
            {/* Lantern body */}
            <rect x="8" y="10" width="24" height="35" rx="4" fill="#dc2626" />

            {/* Lantern top decoration */}
            <rect x="6" y="8" width="28" height="4" rx="2" fill="#fbbf24" />

            {/* Lantern bottom decoration */}
            <rect x="6" y="43" width="28" height="4" rx="2" fill="#fbbf24" />

            {/* Lantern tassel */}
            <line x1="20" y1="47" x2="20" y2="58" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="20" cy="58" r="2" fill="#fbbf24" />

            {/* Glow inside lantern */}
            <ellipse cx="20" cy="25" rx="8" ry="10" fill="#fef08a" opacity="0.6" />

            {/* Lantern lines */}
            <line x1="12" y1="10" x2="12" y2="43" stroke="#fbbf24" strokeWidth="1" opacity="0.5" />
            <line x1="20" y1="10" x2="20" y2="43" stroke="#fbbf24" strokeWidth="1" opacity="0.5" />
            <line x1="28" y1="10" x2="28" y2="43" stroke="#fbbf24" strokeWidth="1" opacity="0.5" />
          </svg>
        </div>
      ))}

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 text-6xl opacity-20 animate-float">
        恭
      </div>
      <div className="absolute bottom-0 right-0 text-6xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>
        喜
      </div>

      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.05) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
