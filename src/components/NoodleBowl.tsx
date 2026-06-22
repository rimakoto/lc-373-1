import Noodles from './Noodles';
import Steam from './Steam';
import Chopsticks from './Chopsticks';

interface NoodleBowlProps {
  progress: number;
  isRunning: boolean;
  isWarning: boolean;
  showChopsticks: boolean;
  isShaking: boolean;
  soupColor: string;
}

export default function NoodleBowl({
  progress,
  isRunning,
  isWarning,
  showChopsticks,
  isShaking,
  soupColor,
}: NoodleBowlProps) {
  return (
    <div
      className={`relative w-full max-w-[500px] aspect-square mx-auto ${
        isShaking ? 'animate-shake' : ''
      }`}
    >
      <Steam progress={progress} isRunning={isRunning} />

      <Chopsticks show={showChopsticks} />

      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 300 320"
          className="w-full h-full drop-shadow-2xl"
          style={{ filter: 'drop-shadow(0 10px 25px rgba(139, 69, 19, 0.25))' }}
        >
          <defs>
            <radialGradient id="soupGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={soupColor} stopOpacity="0.95" />
              <stop offset="60%" stopColor={soupColor} stopOpacity="1" />
              <stop offset="100%" stopColor="#5C3317" stopOpacity="1" />
            </radialGradient>

            <linearGradient id="bowlOuterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAFAFA" />
              <stop offset="40%" stopColor="#F0EBE0" />
              <stop offset="100%" stopColor="#D4C9B8" />
            </linearGradient>

            <linearGradient id="bowlInnerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EDE6D6" />
            </linearGradient>

            <linearGradient id="rimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#F5F0E3" />
              <stop offset="100%" stopColor="#D4C9B8" />
            </linearGradient>

            <pattern id="bowlPattern" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="0.8" fill="#C9B896" opacity="0.3" />
              <circle cx="20" cy="15" r="0.6" fill="#C9B896" opacity="0.25" />
              <circle cx="10" cy="25" r="0.5" fill="#C9B896" opacity="0.2" />
            </pattern>

            <clipPath id="bowlClip">
              <ellipse cx="150" cy="130" rx="115" ry="38" />
            </clipPath>

            <filter id="bowlShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
              <feOffset dx="0" dy="4" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <ellipse
            cx="150"
            cy="298"
            rx="90"
            ry="10"
            fill="#000"
            opacity="0.1"
          />

          <path
            d="M 45 135 
               Q 42 135 40 140 
               L 55 255 
               Q 62 275 95 285 
               L 205 285 
               Q 238 275 245 255 
               L 260 140 
               Q 258 135 255 135
               Q 258 130 250 128
               Q 200 118 150 118
               Q 100 118 50 128
               Q 42 130 45 135 Z"
            fill="url(#bowlOuterGrad)"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            strokeLinejoin="round"
            filter="url(#bowlShadow)"
          />

          <rect
            x="40"
            y="138"
            width="220"
            height="150"
            fill="url(#bowlPattern)"
            opacity="0.5"
            clipPath="url(#bowlOuterGrad)"
          />

          <ellipse
            cx="150"
            cy="130"
            rx="118"
            ry="40"
            fill="url(#rimGrad)"
            stroke="#3D2B1F"
            strokeWidth="2.5"
            className={isWarning ? 'animate-pulse-red' : ''}
            style={{
              filter: isWarning
                ? 'drop-shadow(0 0 12px rgba(255,68,68,0.7))'
                : 'none',
              transition: 'filter 0.5s ease',
            }}
          />

          {isWarning && (
            <ellipse
              cx="150"
              cy="130"
              rx="118"
              ry="40"
              fill="none"
              stroke="#FF4444"
              strokeWidth="4"
              opacity="0.6"
              style={{
                animation: 'pulseRed 1s ease-in-out infinite',
              }}
            />
          )}

          <ellipse
            cx="150"
            cy="130"
            rx="112"
            ry="35"
            fill="url(#bowlInnerGrad)"
          />

          <g clipPath="url(#bowlClip)">
            <ellipse
              cx="150"
              cy="145"
              rx="105"
              ry="50"
              fill="url(#soupGrad)"
            />

            <ellipse
              cx="150"
              cy="138"
              rx="95"
              ry="32"
              fill="none"
              stroke="rgba(255,200,150,0.4)"
              strokeWidth="2"
              style={{
                transform: `scale(${1 + progress * 0.02})`,
                transformOrigin: 'center',
                transition: 'transform 0.5s ease',
              }}
            />

            <g opacity={0.3 + progress * 0.2}>
              {[0, 1, 2, 3, 4].map((i) => (
                <ellipse
                  key={i}
                  cx={110 + i * 20}
                  cy={148 + Math.sin(i * 1.2) * 6}
                  rx={6 + progress * 2}
                  ry={2 + progress * 0.8}
                  fill="rgba(255,220,180,0.3)"
                />
              ))}
            </g>

            <Noodles progress={progress} />
          </g>

          <g opacity="0.6">
            <path
              d="M 60 180 Q 58 200 62 220"
              stroke="#A89070"
              strokeWidth="0.8"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 85 200 Q 83 220 87 240"
              stroke="#A89070"
              strokeWidth="0.8"
              fill="none"
              opacity="0.4"
            />
            <path
              d="M 215 190 Q 217 210 213 230"
              stroke="#A89070"
              strokeWidth="0.8"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 240 175 Q 242 195 238 215"
              stroke="#A89070"
              strokeWidth="0.8"
              fill="none"
              opacity="0.4"
            />
          </g>

          <path
            d="M 70 285 Q 150 272 230 285"
            stroke="#3D2B1F"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
        </svg>
      </div>
    </div>
  );
}
