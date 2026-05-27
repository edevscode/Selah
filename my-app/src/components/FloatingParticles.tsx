import { useMemo } from 'react';

interface Particle {
  id: number;
  left: number;   // % from left
  top: number;    // % from top
  size: number;   // px
  duration: number; // s
  delay: number;    // s
  shape: 'circle' | 'diamond';
}

interface FloatingParticlesProps {
  darkMode?: boolean;
  count?: number;
}

export function FloatingParticles({ darkMode = false, count = 18 }: FloatingParticlesProps) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: (i * 5.5 + Math.sin(i * 1.3) * 12 + 50) % 100,
      top:  (i * 5.8 + Math.cos(i * 1.1) * 15 + 50) % 100,
      size: 3 + (i % 5) * 1.5,
      duration: 12 + (i % 7) * 2.5,
      delay: (i % 9) * 1.1,
      shape: i % 5 === 0 ? 'diamond' : 'circle',
    }));
  }, [count]);

  const baseColor = darkMode
    ? 'rgba(209, 167, 58, 0.25)'
    : 'rgba(209, 167, 58, 0.18)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {particles.map(p => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top:  `${p.top}%`,
            width:  p.size,
            height: p.size,
            borderRadius: p.shape === 'circle' ? '50%' : '2px',
            transform: p.shape === 'diamond' ? 'rotate(45deg)' : undefined,
            backgroundColor: baseColor,
            animation: `particleDrift ${p.duration}s ${p.delay}s infinite ease-in-out`,
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  );
}
