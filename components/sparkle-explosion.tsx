'use client';

import { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  size: number;
  delay: number;
}

interface SparkleExplosionProps {
  trigger: boolean;
}

export default function SparkleExplosion({ trigger }: SparkleExplosionProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    if (!trigger) return;

    // Generate random sparkles
    const newSparkles: Sparkle[] = Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2;
      const distance = 150 + Math.random() * 100;
      return {
        id: i,
        x: 0,
        y: 0,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        size: 4 + Math.random() * 8,
        delay: Math.random() * 0.1,
      };
    });

    setSparkles(newSparkles);

    // Clear sparkles after animation completes
    const timer = setTimeout(() => {
      setSparkles([]);
    }, 1000);

    return () => clearTimeout(timer);
  }, [trigger]);

  if (sparkles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute w-2 h-2 rounded-full animate-sparkle-burst"
          style={{
            left: '50%',
            top: '50%',
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            background: `radial-gradient(circle, #fef08a 0%, #fbbf24 50%, #f59e0b 100%)`,
            boxShadow: `0 0 ${sparkle.size}px #fbbf24, 0 0 ${sparkle.size * 2}px #f59e0b`,
            '--tx': `${sparkle.tx}px`,
            '--ty': `${sparkle.ty}px`,
            animation: `sparkle-burst 0.8s ease-out forwards`,
            animationDelay: `${sparkle.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
