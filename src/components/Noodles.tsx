import { useMemo } from 'react';

interface NoodlesProps {
  progress: number;
}

interface NoodlePath {
  id: number;
  baseD: string;
  startX: number;
  startY: number;
}

export default function Noodles({ progress }: NoodlesProps) {
  const noodles = useMemo<NoodlePath[]>(() => {
    const paths: NoodlePath[] = [];
    const centerX = 150;
    const centerY = 165;

    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
      const radius = 35 + Math.random() * 35;
      const sx = centerX + Math.cos(angle) * radius;
      const sy = centerY + Math.sin(angle) * radius * 0.45;

      const curl = 18 + Math.random() * 25;
      const cp1x = sx + (Math.random() - 0.5) * curl;
      const cp1y = sy - curl * (0.5 + Math.random() * 0.5);
      const cp2x = sx + (Math.random() - 0.5) * curl * 1.5;
      const cp2y = sy - curl * (1 + Math.random() * 0.5);
      const ex = sx + (Math.random() - 0.5) * 25;
      const ey = sy - curl * (1.4 + Math.random() * 0.7);

      paths.push({
        id: i,
        baseD: `M ${sx} ${sy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${ex} ${ey}`,
        startX: sx,
        startY: sy,
      });
    }
    return paths;
  }, []);

  const spreadFactor = progress * 0.55;
  const strokeWidth = 4 + progress * 2;

  return (
    <g>
      <defs>
        <linearGradient id="noodleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE89A" />
          <stop offset="40%" stopColor="#F4D06F" />
          <stop offset="100%" stopColor="#D4A84B" />
        </linearGradient>
        <filter id="noodleShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" />
          <feOffset dx="0" dy="1" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.25" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {noodles.map((n, i) => {
        const cx = 150;
        const cy = 165;
        const dx = n.startX - cx;
        const dy = n.startY - cy;
        const offsetX = dx * spreadFactor;
        const offsetY = dy * spreadFactor * 0.5;
        const droopY = progress * 18 * (0.6 + Math.sin(i * 0.8) * 0.4);

        const originalPath = n.baseD;
        const coords = originalPath.match(/-?\d+\.?\d*/g)?.map(Number) || [];
        if (coords.length < 8) return null;

        const [sx, sy, cp1x, cp1y, cp2x, cp2y, ex, ey] = coords;
        const soften = progress * 0.35;

        const newD = `M ${sx + offsetX} ${sy + offsetY + droopY * 0.2} 
          C ${cp1x + offsetX * (1 - soften)} ${cp1y + offsetY * 0.5 + droopY * 0.4 - progress * 5}, 
            ${cp2x + offsetX * (1 - soften * 1.5)} ${cp2y + offsetY * 0.3 + droopY * 0.7 + progress * 3}, 
            ${ex + offsetX * (1 - soften * 2)} ${ey + droopY}`;

        return (
          <path
            key={n.id}
            d={newD}
            stroke="url(#noodleGrad)"
            strokeWidth={strokeWidth + (i % 3) * 0.8}
            strokeLinecap="round"
            fill="none"
            filter="url(#noodleShadow)"
            style={{
              transition: 'all 0.3s ease-out',
              opacity: 0.92 + (i % 4) * 0.02,
            }}
          />
        );
      })}

      <g opacity={0.4 + progress * 0.3}>
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={130 + i * 20}
            cy={158 + Math.sin(i * 2) * 8}
            rx={4 + progress * 2}
            ry={3 + progress * 1.5}
            fill="#E85D2C"
            opacity={0.5}
          />
        ))}
      </g>
    </g>
  );
}
