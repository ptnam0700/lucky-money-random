'use client';

import { useEffect, useState } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  particles: {
    id: number;
    fx: number;
    fy: number;
    color: string;
  }[];
}

interface FireworksProps {
  trigger: boolean;
  count?: number;
}

export default function Fireworks({ trigger, count = 1 }: FireworksProps) {
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  useEffect(() => {
    if (!trigger) return;

    const newFireworks: Firework[] = [];

    for (let w = 0; w < count; w++) {
      const particles = Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const distance = 150 + Math.random() * 150;
        return {
          id: i,
          fx: Math.cos(angle) * distance,
          fy: Math.sin(angle) * distance,
          color: ['#dc2626', '#fbbf24', '#f59e0b', '#fef08a'][Math.floor(Math.random() * 4)],
        };
      });

      newFireworks.push({
        id: w,
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 40,
        particles,
      });
    }

    setFireworks(newFireworks);

    // Clear fireworks after animation
    const timer = setTimeout(() => {
      setFireworks([]);
    }, 1200);

    return () => clearTimeout(timer);
  }, [trigger, count]);

  if (fireworks.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {fireworks.map((firework) =>
        firework.particles.map((particle) => (
          <div
            key={`${firework.id}-${particle.id}`}
            className="absolute w-2 h-2 rounded-full animate-firework-burst"
            style={{
              left: `${firework.x}%`,
              top: `${firework.y}%`,
              width: '8px',
              height: '8px',
              background: particle.color,
              boxShadow: `0 0 8px ${particle.color}`,
              '--fx': `${particle.fx}px`,
              '--fy': `${particle.fy}px`,
              animation: `firework-burst 1s ease-out forwards`,
              animationDelay: `${Math.random() * 0.2}s`,
            } as React.CSSProperties}
          />
        ))
      )}
    </div>
  );
}
