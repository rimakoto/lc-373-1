import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SteamProps {
  progress: number;
  isRunning: boolean;
}

interface SteamParticle {
  id: number;
  x: number;
  delay: number;
  size: number;
}

export default function Steam({ progress, isRunning }: SteamProps) {
  const particles = useMemo<SteamParticle[]>(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 30 + (i * 60) / 8 + (Math.random() - 0.5) * 15,
      delay: i * 0.35 + Math.random() * 0.3,
      size: 18 + Math.random() * 14,
    }));
  }, []);

  const baseOpacity = isRunning ? Math.max(0.15, 0.8 - progress * 0.65) : 0.2;
  const particleCount = isRunning ? Math.max(2, Math.floor(8 - progress * 6)) : 3;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {particles.slice(0, particleCount).map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: '58%',
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, rgba(255,255,255,${baseOpacity}) 0%, rgba(255,255,255,0) 70%)`,
            filter: 'blur(3px)',
          }}
          animate={{
            y: [0, -25, -55],
            opacity: [baseOpacity * 0.9, baseOpacity * 0.5, 0],
            scale: [1, 1.15, 0.7],
            x: [0, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 20],
          }}
          transition={{
            duration: 3.2,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
